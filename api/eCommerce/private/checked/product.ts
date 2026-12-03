import {ObjectId} from "mongodb";
import {mediaUploadMW} from "@coreModule/utilities/middlewares/mediaUploadMW";
import {createCrudRouter} from "@coreModule/api/crudRouterFactory";
import {buildCreateDataFromSchemaDef, buildUpdateDataFromSchemaDef} from "@coreModule/api/buildUpdateDataFromSchemaDef";
import {nestedEntityToRef} from "@coreModule/utilities/mappers/common.mapper";
import {createProductFormSchema} from "armonia/src/modules/eCommerce/api/eCommerce/private/product/createProduct.form.validator";
import {editProductFormSchema} from "armonia/src/modules/eCommerce/api/eCommerce/private/product/editProduct.form.validator";
import {productSelectFormSchema} from "armonia/src/modules/eCommerce/api/eCommerce/private/product/product.select.form.validator";
import {ProductSchemaDef} from "armonia/src/modules/eCommerce/api/eCommerce/private/product/product.schema-def";
import Product from "@eCommerceModule/database/schemas/product/product";
import {productService} from "@eCommerceModule/database/schemas/product/product.service";
import {productOrderService} from "@eCommerceModule/database/schemas/productOrder/productOrder.service";
import {assertPricedWhenActive, assertValidBundle, ProductActions} from "@eCommerceModule/database/schemas/product/product.actions";
import {productsToDTO, productToDTO} from "@eCommerceModule/utilities/mappers/product/productMapper.dto";
import {productsToSelect} from "@eCommerceModule/utilities/mappers/product/productMapper.select";
import {restoreUnlessKeyTaken} from "@coreModule/api/restoreUnlessKeyTaken";
import {shopCurrencyRefOf} from "@eCommerceModule/utilities/services/shopCurrency";
import {productHub} from "@eCommerceModule/utilities/services/recordHubs";
import type {IProduct} from "@eCommerceModule/database/schemas/product/product";
import type {AuthenticatedMWType} from "@coreModule/utilities/middlewares/authMW";

async function productWithHub(doc: IProduct, {company, actionUserCtx, languageCode}: Pick<AuthenticatedMWType, "company" | "actionUserCtx" | "logger" | "languageCode">) {
    return {...productToDTO(doc), ...(await productHub(doc._id, {companyId: company._id, actionUserCtx, languageCode}))};
}

const mediaUpload = mediaUploadMW({
    fields: {mainImage: 1, gallery: 20, videos: 3, documents: 20},
    fieldMimeTypes: {videos: ["video/mp4", "video/webm", "video/quicktime"]},
    maxFileSize: 250 * 1024 * 1024,
});

const buildProductCreate = buildCreateDataFromSchemaDef(ProductSchemaDef);
const buildProductUpdate = buildUpdateDataFromSchemaDef(ProductSchemaDef);

export const basePath = "/api/eCommerce/product";
export const {router} = createCrudRouter({
    collectionName: "products",
    model: Product,
    service: productService,
    entityName: "Product",
    selectSearchField: "title",
    defaultSort: {createdAt: -1},
    createSchema: createProductFormSchema,
    editSchema: editProductFormSchema,
    selectSchema: productSelectFormSchema,
    toDTO: productToDTO,
    toDTOArray: productsToDTO,
    toSelect: productsToSelect,
    // The single read is the product's hub: the shop orders it is on (UX-03); an edit returns it too, so the open
    // sheet keeps its list.
    enrichSingle: (doc, params) => productWithHub(doc, params),
    enrichUpdate: (doc, params) => productWithHub(doc, params),
    /** When `productOrderId` is posted, limit the picker to products on that order. */
    extraSelectFilter: async ({productOrderId, company, logger, languageCode}) => {
        if (productOrderId == null || productOrderId === "") return {};
        if (!ObjectId.isValid(String(productOrderId))) return {_id: {$in: []}};
        const orderDoc = await productOrderService.findOne(
            {_id: new ObjectId(String(productOrderId)), company: company._id},
            {logger, languageCode},
        );
        if (!orderDoc) return {_id: {$in: []}};
        const productIds = orderDoc.items.flatMap(item => {
            const productId = nestedEntityToRef(item.product);
            return productId ? [productId] : [];
        });
        return {_id: {$in: productIds}};
    },
    createMiddleware: [mediaUpload],
    editMiddleware: [mediaUpload],
    buildCreateData: async (params) => {
        const data = buildProductCreate(params);
        // A product priced without a currency is priced in the shop currency (UX-06).
        if (!data.currency) data.currency = await shopCurrencyRefOf(params.languageCode);
        assertPricedWhenActive(data, params.languageCode);
        await assertValidBundle(data, params);
        return data;
    },
    buildUpdateData: async (params, writeFields) => {
        const data = buildProductUpdate(params, writeFields);
        const {existing} = params;
        assertPricedWhenActive(
            {
                status: data.status ?? existing.status,
                price: "price" in data ? data.price : existing.price,
                hasVariants: data.hasVariants ?? existing.hasVariants,
            },
            params.languageCode,
        );
        if (data.type || data.bundleComponents) {
            await assertValidBundle(
                {_id: existing._id, type: data.type ?? existing.type, bundleComponents: data.bundleComponents ?? existing.bundleComponents},
                params,
            );
        }
        return data;
    },
    actions: ProductActions,
    overrideRestoreHandler: restoreUnlessKeyTaken({
        model: Product,
        service: productService,
        entityName: "Product",
        keys: ["gtin", "upc", "ean"],
        errorCode: "product_already_exists",
    }),
    rateLimits: {read: 60, write: 30, delete: 20},
});
