import type {ViewConfig} from "armonia/src/modules/core/api/auxiliary/private/viewConfig";
import {lifecycleSheetGroup} from "@coreModule/database/schemas/shared/lifecycleSheetGroup";
import {
    PRODUCT_TITLE_MAX,
    PRODUCT_DESCRIPTION_MAX,
    PRODUCT_SKU_MAX,
    PRODUCT_CODE_MAX,
    PRODUCT_URL_MAX,
    PRODUCT_META_TITLE_MAX,
    PRODUCT_META_DESCRIPTION_MAX,
} from "armonia/src/modules/eCommerce/api/eCommerce/private/product/product.schema-def";

export const productSheetView: ViewConfig = {
    model: "products",
    viewType: "sheet",
    sheetWidget: "#ProductSheetView",
    accessModel: "products",
    apiUrl: "/api/eCommerce/product",
    header: {
        titleField: "title",
        subtitleKey: "productSubtitle",
        showCloseButton: true,
    },
    nodes: [
        // The platform hid it after a report (D191): staff still see it, and why the public no longer does.
        {
            render: "#SheetGroup",
            dependent: "hiddenByPlatform",
            props: {title: "hiddenByPlatform", titleIcon: "#IconEyeOff", accent: "danger", defaultOpen: true},
            children: [
                {
                    render: "#SheetGrid",
                    props: {columns: 1},
                    children: [
                        {
                            render: "#DisplayCard",
                            permissions: {read: "hiddenByPlatform"},
                            field: {
                                name: "hiddenByPlatform",
                                widget: "#DisplayCard",
                                label: "hiddenByPlatformNote",
                                widgetProps: {icon: "#IconEyeOff", dontRenderValue: true},
                            },
                        },
                    ],
                },
            ],
        },
        {
            render: "#SheetGroup",
            props: {title: "overview", defaultOpen: true},
            children: [
                {
                    render: "#SheetGrid",
                    props: {columns: 3},
                    children: [
                        {
                            render: "#DisplayCard",
                            dependent: "price",
                            permissions: {read: "price"},
                            field: {
                                name: "price",
                                widget: "#DisplayCard",
                                label: "price",
                                widgetProps: {
                                    icon: "#IconCurrencyDollar",
                                    format: "locale",
                                    valuePath: ["currency.symbol", "price"],
                                    joinSeparator: " ",
                                    type: "currency",
                                    linkedRefPath: "currency",
                                    linkedSheetModel: "currencies",
                                    linkedSheetWidget: "#CurrencySheetView",
                                    linkedSheetEntityProp: "currency",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "compareAtPrice",
                            permissions: {read: "compareAtPrice"},
                            field: {
                                name: "compareAtPrice",
                                widget: "#DisplayCard",
                                label: "compareAtPrice",
                                widgetProps: {
                                    icon: "#IconCurrencyDollar",
                                    format: "locale",
                                    valuePath: ["currency.symbol", "compareAtPrice"],
                                    joinSeparator: " ",
                                    type: "currency",
                                    linkedRefPath: "currency",
                                    linkedSheetModel: "currencies",
                                    linkedSheetWidget: "#CurrencySheetView",
                                    linkedSheetEntityProp: "currency",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            permissions: {read: "type"},
                            field: {
                                name: "type",
                                widget: "#DisplayCard",
                                label: "type",
                                widgetProps: {
                                    icon: "#IconPackage",
                                    languageKeyCategory: "productType",
                                    type: "enum",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            permissions: {read: "availableForSale"},
                            field: {
                                name: "availableForSale",
                                widget: "#DisplayCard",
                                label: "availableForSale",
                                widgetProps: {
                                    icon: "#IconShoppingCart",
                                    valueType: "boolean",
                                    type: "boolean",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "featured",
                            permissions: {read: "featured"},
                            field: {
                                name: "featured",
                                widget: "#DisplayCard",
                                label: "featured",
                                widgetProps: {
                                    icon: "#IconStar",
                                    valueType: "boolean",
                                    type: "boolean",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "publishedAt",
                            permissions: {read: "publishedAt"},
                            field: {
                                name: "publishedAt",
                                widget: "#DisplayCard",
                                label: "publishedAt",
                                widgetProps: {
                                    icon: "#IconCalendar",
                                    format: "dateTime",
                                    type: "dateTime",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "brand",
                            permissions: {read: "brand"},
                            field: {
                                name: "brand",
                                widget: "#DisplayCard",
                                label: "brand",
                                widgetProps: {icon: "#IconTag"},
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "vendor",
                            permissions: {read: "vendor"},
                            field: {
                                name: "vendor",
                                widget: "#DisplayCard",
                                label: "vendor",
                                widgetProps: {icon: "#IconBuilding"},
                            },
                        },
                    ],
                },
                {
                    render: "#SheetGrid",
                    props: {columns: 1},
                    children: [
                        {
                            render: "#DisplayCard",
                            dependent: "shortDescription",
                            permissions: {read: "shortDescription"},
                            field: {
                                name: "shortDescription",
                                widget: "#DisplayCard",
                                label: "shortDescription",
                                widgetProps: {
                                    icon: "#IconAlignLeft",
                                    expandable: true,
                                    maxLength: 250,
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "description",
                            permissions: {read: "description"},
                            field: {
                                name: "description",
                                widget: "#DisplayCard",
                                label: "description",
                                widgetProps: {
                                    icon: "#IconAlignLeft",
                                    expandable: true,
                                    maxLength: 250,
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "tags",
                            permissions: {read: "tags"},
                            field: {
                                name: "tags",
                                widget: "#DisplayCard",
                                label: "tags",
                                widgetProps: {icon: "#IconTags", valueType: "stringBadgeList"},
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "badges",
                            permissions: {read: "badges"},
                            field: {
                                name: "badges",
                                widget: "#DisplayCard",
                                label: "badges",
                                widgetProps: {icon: "#IconAward", valueType: "stringBadgeList"},
                            },
                        },
                    ],
                },
            ],
        },
        {
            render: "#ReferencesViewModeScope",
            props: {
                storageKey: "product.sheet.inventories.listDisplay",
                defaultMode: "compact",
            },
            children: [
                {
                    render: "#SheetGroup",
                    dependent: "inventories",
                    permissions: {read: "inventories"},
                    props: {
                        title: "inventories",
                        titleActions: "#ReferencesViewModeToggle",
                        defaultOpen: false,
                    },
                    children: [
                        {
                            render: "div",
                            props: {className: "rounded-lg bg-muted/30 border border-border/50"},
                            children: [
                                {
                                    render: "#ReferencesRender",
                                    permissions: {read: "inventories"},
                                    field: {
                                        name: "inventories",
                                        widget: "#ReferencesRender",
                                        widgetProps: {
                                            cardWidget: "#InventoryCard",
                                            itemDataProp: "inventory",
                                            pageSize: 3,
                                            hideActions: true,
                                            compactRow: {
                                                icon: "#IconBuildingWarehouse",
                                                label: "inventoryRow",
                                                valuePath: ["warehouse.name", "quantityOnHand"],
                                                joinSeparator: " · ",
                                                linkedSheetModel: "inventories",
                                                linkedSheetWidget: "#InventorySheetView",
                                                linkedSheetEntityProp: "inventory",
                                            },
                                        },
                                    },
                                },
                            ],
                        },
                    ],
                },
            ],
        },
        // The shop orders it is on (productHub), beside its stock (UX-03).
        {
            // Cards or one line each, the reader's choice (remembered per list).
            render: "#ReferencesViewModeScope",
            props: {storageKey: "eCommerce.product.sheet.orders.listDisplay", defaultMode: "compact"},
            children: [
                {
                    // Read with the caller's own grants on that model; absent when they may not read it (productHub).
                    render: "#SheetGroup",
                    dependent: "orders",
                    dependentRuntimeOnly: true,
                    props: {title: "ordersGroup", titleActions: "#ReferencesViewModeToggle", defaultOpen: false},
                    children: [
                        {
                            render: "div",
                            props: {className: "rounded-lg bg-muted/30 border border-border/50"},
                            children: [
                                {
                                    render: "#ReferencesRender",
                                    field: {
                                        name: "orders",
                                        widget: "#ReferencesRender",
                                        widgetProps: {
                                            cardWidget: "#ProductOrderCard",
                                            pageSize: 4,
                                            columns: 2,
                                            compactRow: {
                                                // Who bought it, when, the order total and how it stands; the order number stays on the opened sheet.
                                                icon: "#IconShoppingCart",
                                                label: "orderRow",
                                                labelPath: ["customer.name", "customer.surname"],
                                                labelJoinSeparator: " ",
                                                valuePath: ["createdAt", "grandTotal", "status"],
                                                valueLanguageKeyCategories: [null, null, "productOrderStatus"],
                                                valueFormats: ["date", {money: "currency"}, null],
                                                joinSeparator: " · ",
                                                linkedSheetModel: "productOrders",
                                                linkedSheetWidget: "#ProductOrderSheetView",
                                                linkedSheetEntityProp: "order",
                                            },
                                        },
                                    },
                                },
                            ],
                        },
                    ],
                },
            ],
        },
        {
            render: "#SheetGroup",
            props: {title: "inventory", defaultOpen: false},
            children: [
                {
                    render: "#SheetGrid",
                    props: {columns: 3},
                    children: [
                        {
                            render: "#DisplayCard",
                            permissions: {read: "trackInventory"},
                            field: {
                                name: "trackInventory",
                                widget: "#DisplayCard",
                                label: "trackInventory",
                                widgetProps: {
                                    icon: "#IconToggleRight",
                                    valueType: "boolean",
                                    type: "boolean",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "allowBackorder",
                            permissions: {read: "allowBackorder"},
                            field: {
                                name: "allowBackorder",
                                widget: "#DisplayCard",
                                label: "allowBackorder",
                                widgetProps: {
                                    icon: "#IconPackageOff",
                                    valueType: "boolean",
                                    type: "boolean",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "lowStockThreshold",
                            permissions: {read: "lowStockThreshold"},
                            field: {
                                name: "lowStockThreshold",
                                widget: "#DisplayCard",
                                label: "lowStockThreshold",
                                widgetProps: {
                                    icon: "#Hash",
                                    format: "locale",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "safetyStock",
                            permissions: {read: "safetyStock"},
                            field: {
                                name: "safetyStock",
                                widget: "#DisplayCard",
                                label: "safetyStock",
                                widgetProps: {
                                    icon: "#Hash",
                                    format: "locale",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "backorderLimit",
                            permissions: {read: "backorderLimit"},
                            field: {
                                name: "backorderLimit",
                                widget: "#DisplayCard",
                                label: "backorderLimit",
                                widgetProps: {
                                    icon: "#Hash",
                                    format: "locale",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "preorderEnabled",
                            permissions: {read: "preorderEnabled"},
                            field: {
                                name: "preorderEnabled",
                                widget: "#DisplayCard",
                                label: "preorderEnabled",
                                widgetProps: {
                                    icon: "#IconClock",
                                    valueType: "boolean",
                                    type: "boolean",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "preorderAvailableAt",
                            permissions: {read: "preorderAvailableAt"},
                            field: {
                                name: "preorderAvailableAt",
                                widget: "#DisplayCard",
                                label: "preorderAvailableAt",
                                widgetProps: {
                                    icon: "#IconCalendar",
                                    format: "dateTime",
                                    type: "dateTime",
                                },
                            },
                        },
                    ],
                },
            ],
        },
        {
            render: "#ReferencesViewModeScope",
            props: {
                storageKey: "product.sheet.categories.listDisplay",
                defaultMode: "compact",
            },
            children: [
                {
                    render: "#SheetGroup",
                    props: {
                        title: "categories",
                        titleActions: "#ReferencesViewModeToggle",
                        defaultOpen: false,
                    },
                    dependent: "categories",
                    permissions: {read: "categories"},
                    children: [
                        {
                            render: "div",
                            props: {className: "rounded-lg bg-muted/30 border border-border/50"},
                            children: [
                                {
                                    render: "#ReferencesRender",
                                    permissions: {read: "categories"},
                                    field: {
                                        name: "categories",
                                        widget: "#ReferencesRender",
                                        widgetProps: {
                                            cardWidget: "#CategoryCard",
                                            itemDataProp: "category",
                                            pageSize: 3,
                                            hideActions: true,
                                            compactRow: {
                                                icon: "#IconCategory2",
                                                label: "category",
                                                valuePath: ["name"],
                                                linkedSheetModel: "productcategories",
                                                linkedSheetWidget: "#CategorySheetView",
                                                linkedSheetEntityProp: "category",
                                            },
                                        },
                                    },
                                },
                            ],
                        },
                    ],
                },
            ],
        },
        {
            render: "#ReferencesViewModeScope",
            props: {
                storageKey: "product.sheet.collections.listDisplay",
                defaultMode: "compact",
            },
            children: [
                {
                    render: "#SheetGroup",
                    props: {
                        title: "collections",
                        titleActions: "#ReferencesViewModeToggle",
                        defaultOpen: false,
                    },
                    dependent: "collections",
                    permissions: {read: "collections"},
                    children: [
                        {
                            render: "div",
                            props: {className: "rounded-lg bg-muted/30 border border-border/50"},
                            children: [
                                {
                                    render: "#ReferencesRender",
                                    permissions: {read: "collections"},
                                    field: {
                                        name: "collections",
                                        widget: "#ReferencesRender",
                                        widgetProps: {
                                            cardWidget: "#CollectionCard",
                                            itemDataProp: "collection",
                                            pageSize: 3,
                                            hideActions: true,
                                            compactRow: {
                                                icon: "#IconBox",
                                                label: "collection",
                                                valuePath: ["name"],
                                                linkedSheetModel: "productCollections",
                                                linkedSheetWidget: "#CollectionSheetView",
                                                linkedSheetEntityProp: "collection",
                                            },
                                        },
                                    },
                                },
                            ],
                        },
                    ],
                },
            ],
        },
        {
            render: "#ReferencesViewModeScope",
            props: {
                storageKey: "product.sheet.variants.listDisplay",
                defaultMode: "compact",
            },
            children: [
                {
                    render: "#SheetGroup",
                    dependentAny: ["variants", "defaultVariant"],
                    permissions: {readAny: ["variants", "defaultVariant", "variantCount"]},
                    props: {
                        title: "productVariants",
                        titleActions: "#ReferencesViewModeToggle",
                        defaultOpen: false,
                    },
                    children: [
                        {
                            render: "#SheetGrid",
                            props: {columns: 2},
                            children: [
                                {
                                    render: "#DisplayCard",
                                    dependent: "defaultVariant",
                                    permissions: {read: "defaultVariant"},
                                    field: {
                                        name: "defaultVariant",
                                        widget: "#DisplayCard",
                                        label: "defaultVariant",
                                        widgetProps: {
                                            icon: "#IconPackage",
                                            parent: "defaultVariant",
                                            valuePath: ["sku"],
                                            linkedRefPath: "defaultVariant",
                                            linkedSheetModel: "productVariants",
                                            linkedSheetWidget: "#ProductVariantSheetView",
                                            linkedSheetEntityProp: "entity",
                                        },
                                    },
                                },
                                {
                                    render: "#DisplayCard",
                                    dependent: "variantCount",
                                    permissions: {read: "variantCount"},
                                    field: {
                                        name: "variantCount",
                                        widget: "#DisplayCard",
                                        label: "variantCount",
                                        widgetProps: {icon: "#Hash"},
                                    },
                                },
                            ],
                        },
                        {
                            dependent: "variants",
                            render: "div",
                            props: {className: "rounded-lg bg-muted/30 border border-border/50"},
                            children: [
                                {
                                    render: "#ReferencesRender",
                                    permissions: {read: "variants"},
                                    field: {
                                        name: "variants",
                                        widget: "#ReferencesRender",
                                        widgetProps: {
                                            cardWidget: "#ProductVariantCard",
                                            itemDataProp: "entity",
                                            pageSize: 3,
                                            hideActions: true,
                                            compactRow: {
                                                icon: "#IconBarcode",
                                                label: "productVariant",
                                                valuePath: ["sku", "status"],
                                                joinSeparator: " · ",
                                                linkedSheetModel: "productVariants",
                                                linkedSheetWidget: "#ProductVariantSheetView",
                                                linkedSheetEntityProp: "entity",
                                            },
                                        },
                                    },
                                },
                            ],
                        },
                    ],
                },
            ],
        },
        {
            render: "#ReferencesViewModeScope",
            props: {
                storageKey: "product.sheet.variantOptions.listDisplay",
                defaultMode: "compact",
            },
            children: [
                {
                    render: "#SheetGroup",
                    props: {
                        title: "variantOptions",
                        titleActions: "#ReferencesViewModeToggle",
                        defaultOpen: false,
                    },
                    dependent: "variantOptions",
                    permissions: {read: "variantOptions"},
                    children: [
                        {
                            render: "div",
                            props: {className: "rounded-lg bg-muted/30 border border-border/50"},
                            children: [
                                {
                                    render: "#ReferencesRender",
                                    permissions: {read: "variantOptions"},
                                    field: {
                                        name: "variantOptions",
                                        widget: "#ReferencesRender",
                                        widgetProps: {
                                            cardWidget: "#ProductAttributeCard",
                                            itemDataProp: "productAttribute",
                                            pageSize: 3,
                                            hideActions: true,
                                            compactRow: {
                                                icon: "#IconList",
                                                label: "productAttribute",
                                                valuePath: ["name"],
                                                linkedSheetModel: "productAttributes",
                                                linkedSheetWidget: "#ProductAttributeSheetView",
                                                linkedSheetEntityProp: "productAttribute",
                                            },
                                        },
                                    },
                                },
                            ],
                        },
                    ],
                },
            ],
        },
        {
            render: "#SheetGroup",
            props: {title: "media", defaultOpen: false},
            dependentAny: ["mainImage", "gallery", "videos", "videoUrls", "documents"],
            children: [
                {
                    render: "div",
                    props: {className: "p-4 rounded-lg bg-muted/30 border border-border/50 max-w-full space-y-4"},
                    children: [
                        {
                            render: "#GalleryCarousel",
                            dependentAny: ["mainImage", "gallery", "videos"],
                            permissions: {readAny: ["mainImage", "gallery", "videos"]},
                            field: {
                                name: "mainImage",
                                widget: "#GalleryCarousel",
                                label: "images",
                                widgetProps: {
                                    icon: "#IconPhoto",
                                    imageGalleryField: "gallery",
                                    videoGalleryField: "videos",
                                    showThumbnails: false,
                                    allowFullScreen: false,
                                    coverAfterFirst: false,
                                    showPreviews: true,
                                    previewLocation: "right",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "videoUrls",
                            permissions: {read: "videoUrls"},
                            field: {
                                name: "videoUrls",
                                widget: "#DisplayCard",
                                label: "videoUrls",
                                widgetProps: {icon: "#IconVideo", valueType: "stringBadgeList"},
                            },
                        },
                        {
                            render: "#SheetMediaFilesStrip",
                            dependent: "documents",
                            permissions: {read: "documents"},
                            field: {
                                name: "documents",
                                widget: "#SheetMediaFilesStrip",
                                label: "documents",
                                widgetProps: {
                                    icon: "#IconFileText",
                                    canDownload: true,
                                    canRemove: false,
                                    isBig: false,
                                },
                            },
                        },
                    ],
                },
            ],
        },
        {
            render: "#SheetGroup",
            props: {title: "pricing", defaultOpen: false},
            dependentAny: ["costPrice", "msrp", "saleStartsAt", "saleEndsAt", "taxable", "taxClass", "minOrderQty", "maxOrderQty", "stepQty"],
            children: [
                {
                    render: "#SheetGrid",
                    props: {columns: 3},
                    children: [
                        {
                            render: "#DisplayCard",
                            dependent: "costPrice",
                            permissions: {read: "costPrice"},
                            field: {
                                name: "costPrice",
                                widget: "#DisplayCard",
                                label: "costPrice",
                                widgetProps: {
                                    icon: "#IconCurrencyDollar",
                                    format: "locale",
                                    valuePath: ["currency.symbol", "costPrice"],
                                    joinSeparator: " ",
                                    type: "currency",
                                    linkedRefPath: "currency",
                                    linkedSheetModel: "currencies",
                                    linkedSheetWidget: "#CurrencySheetView",
                                    linkedSheetEntityProp: "currency",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "msrp",
                            permissions: {read: "msrp"},
                            field: {
                                name: "msrp",
                                widget: "#DisplayCard",
                                label: "msrp",
                                widgetProps: {
                                    icon: "#IconCurrencyDollar",
                                    format: "locale",
                                    type: "locale",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "saleStartsAt",
                            permissions: {read: "saleStartsAt"},
                            field: {
                                name: "saleStartsAt",
                                widget: "#DisplayCard",
                                label: "saleStartsAt",
                                widgetProps: {
                                    icon: "#IconCalendar",
                                    format: "dateTime",
                                    type: "dateTime",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "saleEndsAt",
                            permissions: {read: "saleEndsAt"},
                            field: {
                                name: "saleEndsAt",
                                widget: "#DisplayCard",
                                label: "saleEndsAt",
                                widgetProps: {
                                    icon: "#IconCalendar",
                                    format: "dateTime",
                                    type: "dateTime",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            permissions: {read: "taxable"},
                            field: {
                                name: "taxable",
                                widget: "#DisplayCard",
                                label: "taxable",
                                widgetProps: {
                                    icon: "#IconReceiptTax",
                                    valueType: "boolean",
                                    type: "boolean",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "taxClass",
                            permissions: {read: "taxClass"},
                            field: {
                                name: "taxClass",
                                widget: "#DisplayCard",
                                label: "taxClass",
                                widgetProps: {icon: "#IconReceiptTax"},
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "minOrderQty",
                            permissions: {read: "minOrderQty"},
                            field: {
                                name: "minOrderQty",
                                widget: "#DisplayCard",
                                label: "minOrderQty",
                                widgetProps: {
                                    icon: "#Hash",
                                    format: "locale",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "maxOrderQty",
                            permissions: {read: "maxOrderQty"},
                            field: {
                                name: "maxOrderQty",
                                widget: "#DisplayCard",
                                label: "maxOrderQty",
                                widgetProps: {
                                    icon: "#Hash",
                                    format: "locale",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "stepQty",
                            permissions: {read: "stepQty"},
                            field: {
                                name: "stepQty",
                                widget: "#DisplayCard",
                                label: "stepQty",
                                widgetProps: {
                                    icon: "#Hash",
                                    format: "locale",
                                },
                            },
                        },
                    ],
                },
            ],
        },
        {
            render: "#ReferencesViewModeScope",
            props: {
                storageKey: "product.sheet.bundleComponents.listDisplay",
                defaultMode: "cards",
            },
            children: [
                {
                    render: "#SheetGroup",
                    props: {
                        title: "bundleComponents",
                        titleActions: "#ReferencesViewModeToggle",
                        defaultOpen: false,
                    },
                    dependent: "bundleComponents",
                    permissions: {read: "bundleComponents"},
                    children: [
                        {
                            render: "div",
                            props: {className: "rounded-lg bg-muted/30 border border-border/50"},
                            children: [
                                {
                                    render: "#SheetEmbeddedItemsList",
                                    permissions: {read: "bundleComponents"},
                                    field: {
                                        name: "bundleComponents",
                                        widget: "#SheetEmbeddedItemsList",
                                        widgetProps: {
                                            pageSize: 8,
                                            entityCards: true,
                                            columns: 2,
                                            compactSummaryFields: ["product", "quantity"],
                                            fields: [
                                                {
                                                    name: "product",
                                                    type: "linkedRef",
                                                    className: "text-sm font-medium",
                                                    valuePath: ["title", "sku"],
                                                    joinSeparator: " · ",
                                                    labelKey: "bundleComponentProduct",
                                                    linkedSheetModel: "products",
                                                    linkedSheetWidget: "#ProductSheetView",
                                                    linkedSheetEntityProp: "product",
                                                    icon: "#IconPackage",
                                                },
                                                {
                                                    name: "quantity",
                                                    type: "text",
                                                    className: "text-sm",
                                                    labelKey: "bundleComponentQuantity",
                                                },
                                            ],
                                        },
                                    },
                                },
                            ],
                        },
                    ],
                },
            ],
        },
        {
            render: "#SheetGroup",
            props: {title: "digitalDelivery", defaultOpen: false},
            dependentAny: ["downloadLimit", "downloadExpiryDays"],
            children: [
                {
                    render: "#SheetGrid",
                    props: {columns: 3},
                    children: [
                        {
                            render: "#DisplayCard",
                            dependent: "downloadLimit",
                            permissions: {read: "downloadLimit"},
                            field: {
                                name: "downloadLimit",
                                widget: "#DisplayCard",
                                label: "downloadLimit",
                                widgetProps: {
                                    icon: "#Hash",
                                    format: "locale",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "downloadExpiryDays",
                            permissions: {read: "downloadExpiryDays"},
                            field: {
                                name: "downloadExpiryDays",
                                widget: "#DisplayCard",
                                label: "downloadExpiryDays",
                                widgetProps: {
                                    icon: "#IconCalendar",
                                    format: "locale",
                                },
                            },
                        },
                    ],
                },
            ],
        },
        {
            render: "#SheetGroup",
            props: {title: "identifiers", defaultOpen: false},
            dependentAny: ["barcode", "gtin", "upc", "ean", "isbn", "mpn", "hsCode", "countryOfOrigin"],
            children: [
                {
                    render: "#SheetGrid",
                    props: {columns: 3},
                    children: [
                        {
                            render: "#DisplayCard",
                            dependent: "barcode",
                            permissions: {read: "barcode"},
                            field: {
                                name: "barcode",
                                widget: "#DisplayCard",
                                label: "barcode",
                                widgetProps: {icon: "#IconBarcode"},
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "gtin",
                            permissions: {read: "gtin"},
                            field: {
                                name: "gtin",
                                widget: "#DisplayCard",
                                label: "gtin",
                                widgetProps: {icon: "#IconBarcode"},
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "upc",
                            permissions: {read: "upc"},
                            field: {
                                name: "upc",
                                widget: "#DisplayCard",
                                label: "upc",
                                widgetProps: {icon: "#IconBarcode"},
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "ean",
                            permissions: {read: "ean"},
                            field: {
                                name: "ean",
                                widget: "#DisplayCard",
                                label: "ean",
                                widgetProps: {icon: "#IconBarcode"},
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "isbn",
                            permissions: {read: "isbn"},
                            field: {
                                name: "isbn",
                                widget: "#DisplayCard",
                                label: "isbn",
                                widgetProps: {icon: "#IconBarcode"},
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "mpn",
                            permissions: {read: "mpn"},
                            field: {
                                name: "mpn",
                                widget: "#DisplayCard",
                                label: "mpn",
                                widgetProps: {icon: "#IconBarcode"},
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "hsCode",
                            permissions: {read: "hsCode"},
                            field: {
                                name: "hsCode",
                                widget: "#DisplayCard",
                                label: "hsCode",
                                widgetProps: {icon: "#IconWorld"},
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "countryOfOrigin",
                            permissions: {read: "countryOfOrigin"},
                            field: {
                                name: "countryOfOrigin",
                                widget: "#DisplayCard",
                                label: "countryOfOrigin",
                                widgetProps: {icon: "#IconWorld"},
                            },
                        },
                    ],
                },
            ],
        },
        {
            render: "#SheetGroup",
            props: {title: "shipping", defaultOpen: false},
            dependentAny: ["weight", "dimensions.length", "dimensions.width", "dimensions.height", "volumetricWeight", "shippingClass", "isHazmat", "requiresShipping"],
            children: [
                {
                    render: "#SheetGrid",
                    props: {columns: 3},
                    children: [
                        {
                            render: "#DisplayCard",
                            dependent: "weight",
                            permissions: {read: "weight"},
                            field: {
                                name: "weight",
                                widget: "#DisplayCard",
                                label: "weight",
                                widgetProps: {
                                    icon: "#IconWeight",
                                    format: "locale",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "weight",
                            permissions: {read: "weightUnit"},
                            field: {
                                name: "weightUnit",
                                widget: "#DisplayCard",
                                label: "weightUnit",
                                widgetProps: {
                                    icon: "#IconWeight",
                                    languageKeyCategory: "weightUnits",
                                    type: "enum",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "dimensions.length",
                            permissions: {read: "dimensions"},
                            field: {
                                name: "dimensions.length",
                                widget: "#DisplayCard",
                                label: "dimensionLength",
                                widgetProps: {
                                    icon: "#IconRuler",
                                    format: "locale",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "dimensions.width",
                            permissions: {read: "dimensions"},
                            field: {
                                name: "dimensions.width",
                                widget: "#DisplayCard",
                                label: "dimensionWidth",
                                widgetProps: {
                                    icon: "#IconRuler",
                                    format: "locale",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "dimensions.height",
                            permissions: {read: "dimensions"},
                            field: {
                                name: "dimensions.height",
                                widget: "#DisplayCard",
                                label: "dimensionHeight",
                                widgetProps: {
                                    icon: "#IconRuler",
                                    format: "locale",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "dimensions.length",
                            permissions: {read: "dimensionUnit"},
                            field: {
                                name: "dimensionUnit",
                                widget: "#DisplayCard",
                                label: "dimensionUnit",
                                widgetProps: {
                                    icon: "#IconRuler",
                                    languageKeyCategory: "dimensionUnits",
                                    type: "enum",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "volumetricWeight",
                            permissions: {read: "volumetricWeight"},
                            field: {
                                name: "volumetricWeight",
                                widget: "#DisplayCard",
                                label: "volumetricWeight",
                                widgetProps: {
                                    icon: "#IconWeight",
                                    format: "locale",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "shippingClass",
                            permissions: {read: "shippingClass"},
                            field: {
                                name: "shippingClass",
                                widget: "#DisplayCard",
                                label: "shippingClass",
                                widgetProps: {icon: "#IconTruckDelivery"},
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "isHazmat",
                            permissions: {read: "isHazmat"},
                            field: {
                                name: "isHazmat",
                                widget: "#DisplayCard",
                                label: "isHazmat",
                                widgetProps: {
                                    icon: "#IconAlertTriangle",
                                    valueType: "boolean",
                                    type: "boolean",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            permissions: {read: "requiresShipping"},
                            field: {
                                name: "requiresShipping",
                                widget: "#DisplayCard",
                                label: "requiresShipping",
                                widgetProps: {
                                    icon: "#IconTruckDelivery",
                                    valueType: "boolean",
                                    type: "boolean",
                                },
                            },
                        },
                    ],
                },
            ],
        },
        {
            render: "#SheetGroup",
            props: {title: "content", defaultOpen: false},
            dependentAny: ["highlights", "careInstructions", "warranty", "faqs"],
            children: [
                {
                    render: "#SheetGrid",
                    props: {columns: 1},
                    children: [
                        {
                            render: "#DisplayCard",
                            dependent: "highlights",
                            permissions: {read: "highlights"},
                            field: {
                                name: "highlights",
                                widget: "#DisplayCard",
                                label: "highlights",
                                widgetProps: {icon: "#IconList", valueType: "stringBadgeList"},
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "careInstructions",
                            permissions: {read: "careInstructions"},
                            field: {
                                name: "careInstructions",
                                widget: "#DisplayCard",
                                label: "careInstructions",
                                widgetProps: {
                                    icon: "#IconInfoCircle",
                                    expandable: true,
                                    maxLength: 250,
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "warranty",
                            permissions: {read: "warranty"},
                            field: {
                                name: "warranty",
                                widget: "#DisplayCard",
                                label: "warranty",
                                widgetProps: {
                                    icon: "#IconShieldCheck",
                                    expandable: true,
                                    maxLength: 250,
                                },
                            },
                        },
                    ],
                },
                {
                    render: "div",
                    dependent: "faqs",
                    permissions: {read: "faqs"},
                    props: {className: "p-4 rounded-lg bg-muted/30 border border-border/50"},
                    children: [
                        {
                            render: "#ExpandableText",
                            permissions: {read: "faqs"},
                            field: {
                                name: "faqs",
                                widget: "#ExpandableText",
                                widgetProps: {className: "text-sm", valueType: "faqBlock"},
                            },
                        },
                    ],
                },
            ],
        },
        {
            render: "#ReferencesViewModeScope",
            props: {
                storageKey: "product.sheet.attributes.listDisplay",
                defaultMode: "cards",
            },
            children: [
                {
                    render: "#SheetGroup",
                    props: {
                        title: "attributes",
                        titleActions: "#ReferencesViewModeToggle",
                        defaultOpen: false,
                    },
                    dependent: "attributes",
                    permissions: {read: "attributes"},
                    children: [
                        {
                            render: "div",
                            props: {className: "rounded-lg bg-muted/30 border border-border/50"},
                            children: [
                                {
                                    render: "#SheetEmbeddedItemsList",
                                    permissions: {read: "attributes"},
                                    field: {
                                        name: "attributes",
                                        widget: "#SheetEmbeddedItemsList",
                                        widgetProps: {
                                            pageSize: 8,
                                            entityCards: true,
                                            columns: 2,
                                            compactSummaryFields: ["name", "values"],
                                            fields: [
                                                {name: "name", type: "text", className: "text-sm font-medium", labelKey: "name"},
                                                {name: "values", type: "text", className: "text-sm", labelKey: "attributeValues"},
                                            ],
                                        },
                                    },
                                },
                            ],
                        },
                    ],
                },
            ],
        },
        {
            render: "#ReferencesViewModeScope",
            props: {
                storageKey: "product.sheet.specifications.listDisplay",
                defaultMode: "cards",
            },
            children: [
                {
                    render: "#SheetGroup",
                    props: {
                        title: "specifications",
                        titleActions: "#ReferencesViewModeToggle",
                        defaultOpen: false,
                    },
                    dependent: "specifications",
                    permissions: {read: "specifications"},
                    children: [
                        {
                            render: "div",
                            props: {className: "rounded-lg bg-muted/30 border border-border/50"},
                            children: [
                                {
                                    render: "#SheetEmbeddedItemsList",
                                    permissions: {read: "specifications"},
                                    field: {
                                        name: "specifications",
                                        widget: "#SheetEmbeddedItemsList",
                                        widgetProps: {
                                            pageSize: 8,
                                            entityCards: true,
                                            columns: 2,
                                            compactSummaryFields: ["label", "value"],
                                            fields: [
                                                {name: "label", type: "text", className: "text-sm font-medium", labelKey: "specLabel"},
                                                {name: "value", type: "text", className: "text-sm", labelKey: "specValue"},
                                            ],
                                        },
                                    },
                                },
                            ],
                        },
                    ],
                },
            ],
        },
        {
            render: "#ReferencesViewModeScope",
            props: {
                storageKey: "product.sheet.relatedProducts.listDisplay",
                defaultMode: "compact",
            },
            children: [
                {
                    render: "#SheetGroup",
                    props: {
                        title: "relatedProducts",
                        titleActions: "#ReferencesViewModeToggle",
                        defaultOpen: false,
                    },
                    dependent: "relatedProducts",
                    permissions: {read: "relatedProducts"},
                    children: [
                        {
                            render: "div",
                            props: {className: "rounded-lg bg-muted/30 border border-border/50"},
                            children: [
                                {
                                    render: "#ReferencesRender",
                                    permissions: {read: "relatedProducts"},
                                    field: {
                                        name: "relatedProducts",
                                        widget: "#ReferencesRender",
                                        widgetProps: {
                                            cardWidget: "#ProductCard",
                                            itemDataProp: "product",
                                            pageSize: 3,
                                            hideActions: true,
                                            compactRow: {
                                                icon: "#IconPackage",
                                                label: "product",
                                                valuePath: ["title", "sku"],
                                                joinSeparator: " · ",
                                                linkedSheetModel: "products",
                                                linkedSheetWidget: "#ProductSheetView",
                                                linkedSheetEntityProp: "product",
                                            },
                                        },
                                    },
                                },
                            ],
                        },
                    ],
                },
            ],
        },
        {
            render: "#ReferencesViewModeScope",
            props: {
                storageKey: "product.sheet.upsells.listDisplay",
                defaultMode: "compact",
            },
            children: [
                {
                    render: "#SheetGroup",
                    props: {
                        title: "upsells",
                        titleActions: "#ReferencesViewModeToggle",
                        defaultOpen: false,
                    },
                    dependent: "upsells",
                    permissions: {read: "upsells"},
                    children: [
                        {
                            render: "div",
                            props: {className: "rounded-lg bg-muted/30 border border-border/50"},
                            children: [
                                {
                                    render: "#ReferencesRender",
                                    permissions: {read: "upsells"},
                                    field: {
                                        name: "upsells",
                                        widget: "#ReferencesRender",
                                        widgetProps: {
                                            cardWidget: "#ProductCard",
                                            itemDataProp: "product",
                                            pageSize: 3,
                                            hideActions: true,
                                            compactRow: {
                                                icon: "#IconPackage",
                                                label: "product",
                                                valuePath: ["title", "sku"],
                                                joinSeparator: " · ",
                                                linkedSheetModel: "products",
                                                linkedSheetWidget: "#ProductSheetView",
                                                linkedSheetEntityProp: "product",
                                            },
                                        },
                                    },
                                },
                            ],
                        },
                    ],
                },
            ],
        },
        {
            render: "#ReferencesViewModeScope",
            props: {
                storageKey: "product.sheet.crossSells.listDisplay",
                defaultMode: "compact",
            },
            children: [
                {
                    render: "#SheetGroup",
                    props: {
                        title: "crossSells",
                        titleActions: "#ReferencesViewModeToggle",
                        defaultOpen: false,
                    },
                    dependent: "crossSells",
                    permissions: {read: "crossSells"},
                    children: [
                        {
                            render: "div",
                            props: {className: "rounded-lg bg-muted/30 border border-border/50"},
                            children: [
                                {
                                    render: "#ReferencesRender",
                                    permissions: {read: "crossSells"},
                                    field: {
                                        name: "crossSells",
                                        widget: "#ReferencesRender",
                                        widgetProps: {
                                            cardWidget: "#ProductCard",
                                            itemDataProp: "product",
                                            pageSize: 3,
                                            hideActions: true,
                                            compactRow: {
                                                icon: "#IconPackage",
                                                label: "product",
                                                valuePath: ["title", "sku"],
                                                joinSeparator: " · ",
                                                linkedSheetModel: "products",
                                                linkedSheetWidget: "#ProductSheetView",
                                                linkedSheetEntityProp: "product",
                                            },
                                        },
                                    },
                                },
                            ],
                        },
                    ],
                },
            ],
        },
        {
            render: "#ReferencesViewModeScope",
            props: {
                storageKey: "product.sheet.frequentlyBoughtTogether.listDisplay",
                defaultMode: "compact",
            },
            children: [
                {
                    render: "#SheetGroup",
                    props: {
                        title: "frequentlyBoughtTogether",
                        titleActions: "#ReferencesViewModeToggle",
                        defaultOpen: false,
                    },
                    dependent: "frequentlyBoughtTogether",
                    permissions: {read: "frequentlyBoughtTogether"},
                    children: [
                        {
                            render: "div",
                            props: {className: "rounded-lg bg-muted/30 border border-border/50"},
                            children: [
                                {
                                    render: "#ReferencesRender",
                                    permissions: {read: "frequentlyBoughtTogether"},
                                    field: {
                                        name: "frequentlyBoughtTogether",
                                        widget: "#ReferencesRender",
                                        widgetProps: {
                                            cardWidget: "#ProductCard",
                                            itemDataProp: "product",
                                            pageSize: 3,
                                            hideActions: true,
                                            compactRow: {
                                                icon: "#IconPackage",
                                                label: "product",
                                                valuePath: ["title", "sku"],
                                                joinSeparator: " · ",
                                                linkedSheetModel: "products",
                                                linkedSheetWidget: "#ProductSheetView",
                                                linkedSheetEntityProp: "product",
                                            },
                                        },
                                    },
                                },
                            ],
                        },
                    ],
                },
            ],
        },
        {
            render: "#ReferencesViewModeScope",
            props: {
                storageKey: "product.sheet.reviews.listDisplay",
                defaultMode: "compact",
            },
            children: [
                {
                    render: "#SheetGroup",
                    dependentAny: ["reviews", "reviewCount", "ratingCount"],
                    permissions: {readAny: ["reviews", "ratingAverage", "ratingCount", "reviewCount"]},
                    props: {
                        title: "reviews",
                        titleActions: "#ReferencesViewModeToggle",
                        defaultOpen: false,
                    },
                    children: [
                        {
                            render: "#SheetGrid",
                            props: {columns: 3},
                            children: [
                                {
                                    render: "#DisplayCard",
                                    dependent: "ratingAverage",
                                    permissions: {read: "ratingAverage"},
                                    field: {
                                        name: "ratingAverage",
                                        widget: "#DisplayCard",
                                        label: "ratingAverage",
                                        widgetProps: {
                                            icon: "#IconStar",
                                            format: "locale",
                                        },
                                    },
                                },
                                {
                                    render: "#DisplayCard",
                                    dependent: "ratingCount",
                                    permissions: {read: "ratingCount"},
                                    field: {
                                        name: "ratingCount",
                                        widget: "#DisplayCard",
                                        label: "ratingCount",
                                        widgetProps: {icon: "#Hash"},
                                    },
                                },
                                {
                                    render: "#DisplayCard",
                                    dependent: "reviewCount",
                                    permissions: {read: "reviewCount"},
                                    field: {
                                        name: "reviewCount",
                                        widget: "#DisplayCard",
                                        label: "reviewCount",
                                        widgetProps: {icon: "#Hash"},
                                    },
                                },
                            ],
                        },
                        {
                            dependent: "reviews",
                            render: "div",
                            props: {className: "rounded-lg bg-muted/30 border border-border/50"},
                            children: [
                                {
                                    render: "#ReferencesRender",
                                    permissions: {read: "reviews"},
                                    field: {
                                        name: "reviews",
                                        widget: "#ReferencesRender",
                                        widgetProps: {
                                            cardWidget: "#ProductReviewCard",
                                            itemDataProp: "review",
                                            pageSize: 3,
                                            hideActions: true,
                                            compactRow: {
                                                icon: "#IconStar",
                                                label: "productReview",
                                                valuePath: ["rating", "title"],
                                                joinSeparator: " · ",
                                                linkedSheetModel: "productReviews",
                                                linkedSheetWidget: "#ProductReviewSheetView",
                                                linkedSheetEntityProp: "entity",
                                            },
                                        },
                                    },
                                },
                            ],
                        },
                    ],
                },
            ],
        },
        {
            render: "#SheetGroup",
            props: {title: "seo", defaultOpen: false},
            dependentAny: ["seo.metaTitle", "seo.metaDescription", "seo.metaKeywords", "seo.canonicalUrl", "seo.openGraphTitle", "seo.openGraphDescription", "seo.twitterCard", "seo.structuredDataType", "seo.sitemapPriority", "seo.noIndex"],
            permissions: {read: "seo"},
            children: [
                {
                    render: "#SheetGrid",
                    props: {columns: 3},
                    children: [
                        {
                            render: "#DisplayCard",
                            dependent: "seo.metaTitle",
                            permissions: {read: "seo"},
                            field: {
                                name: "seo.metaTitle",
                                widget: "#DisplayCard",
                                label: "seoMetaTitle",
                                widgetProps: {icon: "#IconSeo"},
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "seo.metaDescription",
                            permissions: {read: "seo"},
                            field: {
                                name: "seo.metaDescription",
                                widget: "#DisplayCard",
                                label: "seoMetaDescription",
                                widgetProps: {icon: "#IconAlignLeft"},
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "seo.metaKeywords",
                            permissions: {read: "seo.metaKeywords"},
                            field: {
                                name: "seo.metaKeywords",
                                widget: "#DisplayCard",
                                label: "seoMetaKeywords",
                                widgetProps: {icon: "#IconTags", valueType: "stringBadgeList"},
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "seo.canonicalUrl",
                            permissions: {read: "seo"},
                            field: {
                                name: "seo.canonicalUrl",
                                widget: "#DisplayCard",
                                label: "seoCanonicalUrl",
                                widgetProps: {icon: "#IconLink"},
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "seo.openGraphTitle",
                            permissions: {read: "seo"},
                            field: {
                                name: "seo.openGraphTitle",
                                widget: "#DisplayCard",
                                label: "seoOpenGraphTitle",
                                widgetProps: {icon: "#IconShare"},
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "seo.openGraphDescription",
                            permissions: {read: "seo"},
                            field: {
                                name: "seo.openGraphDescription",
                                widget: "#DisplayCard",
                                label: "seoOpenGraphDescription",
                                widgetProps: {icon: "#IconAlignLeft"},
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "seo.twitterCard",
                            permissions: {read: "seo"},
                            field: {
                                name: "seo.twitterCard",
                                widget: "#DisplayCard",
                                label: "seoTwitterCard",
                                widgetProps: {
                                    icon: "#IconBrandX",
                                    languageKeyCategory: "twitterCard",
                                    type: "enum",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "seo.structuredDataType",
                            permissions: {read: "seo"},
                            field: {
                                name: "seo.structuredDataType",
                                widget: "#DisplayCard",
                                label: "seoStructuredDataType",
                                widgetProps: {icon: "#IconCode"},
                            },
                        },
                        {
                            render: "#DisplayCard",
                            permissions: {read: "seo"},
                            field: {
                                name: "seo.sitemapInclude",
                                widget: "#DisplayCard",
                                label: "seoSitemapInclude",
                                widgetProps: {
                                    icon: "#IconToggleRight",
                                    valueType: "boolean",
                                    type: "boolean",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "seo.sitemapPriority",
                            permissions: {read: "seo"},
                            field: {
                                name: "seo.sitemapPriority",
                                widget: "#DisplayCard",
                                label: "seoSitemapPriority",
                                widgetProps: {
                                    icon: "#Hash",
                                    format: "locale",
                                },
                            },
                        },
                        {
                            render: "#DisplayCard",
                            dependent: "seo.noIndex",
                            permissions: {read: "seo"},
                            field: {
                                name: "seo.noIndex",
                                widget: "#DisplayCard",
                                label: "seoNoIndex",
                                widgetProps: {
                                    icon: "#IconEyeOff",
                                    valueType: "boolean",
                                    type: "boolean",
                                },
                            },
                        },
                    ],
                },
            ],
        },
        lifecycleSheetGroup,
    ],
};

const productTypeOptions = [
    {value: "physical", label: "form.productType.physical"},
    {value: "digital", label: "form.productType.digital"},
    {value: "service", label: "form.productType.service"},
    {value: "variable", label: "form.productType.variable"},
    {value: "bundle", label: "form.productType.bundle"},
    {value: "gift_card", label: "form.productType.gift_card"},
] as const;

const weightUnitOptions = [
    {value: "kg", label: "form.weightUnit.kg"},
    {value: "lb", label: "form.weightUnit.lb"},
    {value: "g", label: "form.weightUnit.g"},
    {value: "oz", label: "form.weightUnit.oz"},
] as const;

const dimensionUnitOptions = [
    {value: "cm", label: "form.dimensionUnit.cm"},
    {value: "in", label: "form.dimensionUnit.in"},
] as const;

const twitterCardOptions = [
    {value: "summary", label: "form.twitterCard.summary"},
    {value: "summary_large_image", label: "form.twitterCard.summary_large_image"},
] as const;

const productCreteFormNodes: ViewConfig["nodes"] = [
    // ── General ────────────────────────────────────────────────
    {
        render: "#TitleWithCollapse",
        props: {title: "form.generalSectionTitle", defaultOpen: true},
        children: [
            {
                render: "#FormGrid",
                props: {columns: 3},
                children: [
                    {
                        render: "#Field",
                        field: {
                            name: "title",
                            widget: "#Input",
                            label: "form.titleLabel",
                            placeholder: "form.titlePlaceholder",
                            required: true,
                            widgetProps: {maxLength: PRODUCT_TITLE_MAX},
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "type",
                            widget: "#SimpleSelect",
                            label: "form.typeLabel",
                            placeholder: "form.typePlaceholder",
                            required: true,
                            widgetProps: {
                                options: productTypeOptions,
                                className: "grow w-full",
                            },
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "brand",
                            widget: "#Input",
                            label: "form.brandLabel",
                            placeholder: "form.brandPlaceholder",
                            widgetProps: {maxLength: PRODUCT_TITLE_MAX},
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "vendor",
                            widget: "#Input",
                            label: "form.vendorLabel",
                            placeholder: "form.vendorPlaceholder",
                            widgetProps: {maxLength: PRODUCT_TITLE_MAX},
                        },
                    },
                ],
            },
            {
                render: "#Field",
                field: {
                    name: "shortDescription",
                    widget: "#Textarea",
                    label: "form.shortDescriptionLabel",
                    placeholder: "form.shortDescriptionPlaceholder",
                    widgetProps: {
                        rows: 3,
                        className: "field-sizing-fixed max-h-32 min-h-16 overflow-y-auto",
                        maxLength: PRODUCT_DESCRIPTION_MAX,
                    },
                },
            },
            {
                render: "#Field",
                field: {
                    name: "description",
                    widget: "#Textarea",
                    label: "form.descriptionLabel",
                    placeholder: "form.descriptionPlaceholder",
                    widgetProps: {
                        rows: 6,
                        className: "field-sizing-fixed max-h-56 min-h-24 overflow-y-auto",
                        maxLength: PRODUCT_DESCRIPTION_MAX,
                    },
                },
            },
            {
                render: "#Field",
                field: {
                    name: "tags",
                    widget: "#StringArrayInput",
                    label: "form.tagsLabel",
                    placeholder: "form.tagsPlaceholder",
                    widgetProps: {
                        removeTooltipKey: "form.removeTag",
                        maxLength: PRODUCT_TITLE_MAX,
                    },
                },
            },
        ],
    },

    // ── Media ──────────────────────────────────────────────────
    {
        render: "#TitleWithCollapse",
        props: {title: "form.mediaSectionTitle"},
        children: [
            {
                render: "#Field",
                field: {
                    name: "mainImage",
                    widget: "#MediaField",
                    label: "form.mainImageLabel",
                    widgetProps: {
                        mediaType: "image",
                        mode: "single",
                    },
                },
            },
            {
                render: "#Field",
                field: {
                    name: "gallery",
                    widget: "#MediaField",
                    label: "form.galleryLabel",
                    widgetProps: {
                        mediaType: "image",
                        mode: "multiple",
                        maxCount: 20,
                    },
                },
            },
            {
                render: "#Field",
                field: {
                    name: "videos",
                    widget: "#MediaField",
                    label: "form.videosLabel",
                    widgetProps: {
                        mediaType: "video",
                        mode: "multiple",
                        maxCount: 3,
                    },
                },
            },
            {
                render: "#Field",
                field: {
                    name: "documents",
                    widget: "#MediaField",
                    label: "form.documentsLabel",
                    widgetProps: {
                        mediaType: "file",
                        mode: "multiple",
                        maxCount: 20,
                    },
                },
            },
            {
                render: "#Field",
                field: {
                    name: "videoUrls",
                    widget: "#StringArrayInput",
                    label: "form.videoUrlsLabel",
                    placeholder: "form.videoUrlPlaceholder",
                    widgetProps: {
                        removeTooltipKey: "form.removeVideoUrl",
                        maxLength: PRODUCT_URL_MAX,
                    },
                },
            },
        ],
    },

    // ── Pricing ────────────────────────────────────────────────
    {
        render: "#TitleWithCollapse",
        props: {title: "form.pricingSectionTitle"},
        children: [
            {
                render: "#FormGrid",
                props: {columns: 3},
                children: [
                    {
                        render: "#Field",
                        field: {
                            name: "currency",
                            widget: "#ApiSelect",
                            label: "form.currencyLabel",
                            placeholder: "form.currencyPlaceholder",
                            widgetProps: {
                                apiUrl: "/api/finance/currency/select",
                                normalizeEmptyToUndefined: true,
                                defaultOptionsFormExtraKey: "currencyDefaultOptions",
                            },
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "price",
                            widget: "#Input",
                            label: "form.priceLabel",
                            placeholder: "form.pricePlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                            },
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "compareAtPrice",
                            widget: "#Input",
                            label: "form.compareAtPriceLabel",
                            placeholder: "form.compareAtPricePlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                            },
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "costPrice",
                            widget: "#Input",
                            label: "form.costPriceLabel",
                            placeholder: "form.costPricePlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                            },
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "msrp",
                            widget: "#Input",
                            label: "form.msrpLabel",
                            placeholder: "form.msrpPlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                            },
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "saleStartsAt",
                            widget: "#DateInput",
                            label: "form.saleStartsAtLabel",
                            placeholder: "form.saleStartsAtPlaceholder",
                            widgetProps: {valueFormat: "YYYY-MM-DD HH:mm"},
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "saleEndsAt",
                            widget: "#DateInput",
                            label: "form.saleEndsAtLabel",
                            placeholder: "form.saleEndsAtPlaceholder",
                            widgetProps: {valueFormat: "YYYY-MM-DD HH:mm"},
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "minOrderQty",
                            widget: "#Input",
                            label: "form.minOrderQtyLabel",
                            placeholder: "form.minOrderQtyPlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                                step: 1,
                            },
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "maxOrderQty",
                            widget: "#Input",
                            label: "form.maxOrderQtyLabel",
                            placeholder: "form.maxOrderQtyPlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                                step: 1,
                            },
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "stepQty",
                            widget: "#Input",
                            label: "form.stepQtyLabel",
                            placeholder: "form.stepQtyPlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                                step: 1,
                            },
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "taxClass",
                            widget: "#Input",
                            label: "form.taxClassLabel",
                            placeholder: "form.taxClassPlaceholder",
                            widgetProps: {maxLength: PRODUCT_CODE_MAX},
                        },
                    },
                ],
            },
            {
                render: "#FormGrid",
                props: {columns: 3},
                children: [
                    {
                        render: "#Field",
                        field: {
                            name: "taxable",
                            widget: "#Switch",
                            label: "form.taxableLabel",
                        },
                    },
                ],
            },
        ],
    },

    // ── Inventory ──────────────────────────────────────────────
    {
        render: "#TitleWithCollapse",
        props: {title: "form.inventorySectionTitle"},
        children: [
            {
                render: "#FormGrid",
                props: {columns: 3},
                children: [
                    {
                        render: "#Field",
                        field: {
                            name: "lowStockThreshold",
                            widget: "#Input",
                            label: "form.lowStockThresholdLabel",
                            placeholder: "form.lowStockThresholdPlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                                step: 1,
                            },
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "safetyStock",
                            widget: "#Input",
                            label: "form.safetyStockLabel",
                            placeholder: "form.safetyStockPlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                                step: 1,
                            },
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "backorderLimit",
                            widget: "#Input",
                            label: "form.backorderLimitLabel",
                            placeholder: "form.backorderLimitPlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                                step: 1,
                            },
                        },
                    },
                ],
            },
            {
                render: "#FormGrid",
                props: {columns: 3},
                children: [
                    {
                        render: "#Field",
                        field: {
                            name: "trackInventory",
                            widget: "#Switch",
                            label: "form.trackInventoryLabel",
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "allowBackorder",
                            widget: "#Switch",
                            label: "form.allowBackorderLabel",
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "preorderEnabled",
                            widget: "#Switch",
                            label: "form.preorderEnabledLabel",
                        },
                    },
                ],
            },
            {
                render: "#FormWhenFieldValueIn",
                props: {watchField: "preorderEnabled", whenValues: ["true"], clearFields: ["preorderAvailableAt"]},
                children: [
                    {
                        render: "#Field",
                        field: {
                            name: "preorderAvailableAt",
                            widget: "#DateInput",
                            label: "form.preorderAvailableAtLabel",
                            placeholder: "form.preorderAvailableAtPlaceholder",
                            widgetProps: {valueFormat: "YYYY-MM-DD HH:mm"},
                        },
                    },
                ],
            },
        ],
    },

    // ── Identifiers ────────────────────────────────────────────
    {
        render: "#TitleWithCollapse",
        props: {title: "form.identifiersSectionTitle"},
        children: [
            {
                render: "#FormGrid",
                props: {columns: 3},
                children: [
                    {
                        render: "#Field",
                        field: {
                            name: "sku",
                            widget: "#Input",
                            label: "form.skuLabel",
                            placeholder: "form.skuPlaceholder",
                            widgetProps: {maxLength: PRODUCT_SKU_MAX},
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "barcode",
                            widget: "#Input",
                            label: "form.barcodeLabel",
                            placeholder: "form.barcodePlaceholder",
                            widgetProps: {maxLength: PRODUCT_CODE_MAX},
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "gtin",
                            widget: "#Input",
                            label: "form.gtinLabel",
                            placeholder: "form.gtinPlaceholder",
                            widgetProps: {maxLength: PRODUCT_CODE_MAX},
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "upc",
                            widget: "#Input",
                            label: "form.upcLabel",
                            placeholder: "form.upcPlaceholder",
                            widgetProps: {maxLength: PRODUCT_CODE_MAX},
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "ean",
                            widget: "#Input",
                            label: "form.eanLabel",
                            placeholder: "form.eanPlaceholder",
                            widgetProps: {maxLength: PRODUCT_CODE_MAX},
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "isbn",
                            widget: "#Input",
                            label: "form.isbnLabel",
                            placeholder: "form.isbnPlaceholder",
                            widgetProps: {maxLength: PRODUCT_CODE_MAX},
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "mpn",
                            widget: "#Input",
                            label: "form.mpnLabel",
                            placeholder: "form.mpnPlaceholder",
                            widgetProps: {maxLength: PRODUCT_CODE_MAX},
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "hsCode",
                            widget: "#Input",
                            label: "form.hsCodeLabel",
                            placeholder: "form.hsCodePlaceholder",
                            widgetProps: {maxLength: PRODUCT_CODE_MAX},
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "countryOfOrigin",
                            widget: "#Input",
                            label: "form.countryOfOriginLabel",
                            placeholder: "form.countryOfOriginPlaceholder",
                            widgetProps: {maxLength: PRODUCT_TITLE_MAX},
                        },
                    },
                ],
            },
        ],
    },

    // ── Organization ───────────────────────────────────────────
    {
        render: "#TitleWithCollapse",
        props: {title: "form.organizationSectionTitle"},
        children: [
            {
                render: "#Field",
                field: {
                    name: "categories",
                    widget: "#ObjectIdChipsInput",
                    label: "form.categoriesLabel",
                    widgetProps: {apiUrl: "/api/eCommerce/category/select", postBody: {inShopBranches: true}, placeholderKey: "form.selectCategory", removeTooltipKey: "form.removeCategory", selectPageSizeCreate: 50, selectPageSizeEdit: 200, labelRefFormExtraKey: "categories"},
                },
            },
            {
                render: "#Field",
                field: {
                    name: "collections",
                    widget: "#ObjectIdChipsInput",
                    label: "form.collectionsLabel",
                    widgetProps: {apiUrl: "/api/eCommerce/collection/select", placeholderKey: "form.selectCollection", removeTooltipKey: "form.removeCollection", selectPageSizeCreate: 50, selectPageSizeEdit: 200, labelRefFormExtraKey: "collections"},
                },
            },
        ],
    },

    // ── Variants & options ─────────────────────────────────────
    {
        render: "#TitleWithCollapse",
        props: {title: "form.variantsSectionTitle"},
        children: [
            {
                render: "#Field",
                field: {
                    name: "variantOptions",
                    widget: "#ObjectIdChipsInput",
                    label: "form.variantOptionsLabel",
                    widgetProps: {apiUrl: "/api/eCommerce/productAttribute/select", placeholderKey: "form.selectAttribute", removeTooltipKey: "form.removeAttribute", selectPageSizeCreate: 50, selectPageSizeEdit: 200, labelRefFormExtraKey: "variantOptions"},
                },
            },
            {
                render: "#FormGrid",
                props: {columns: 3},
                children: [
                    {
                        render: "#Field",
                        field: {
                            name: "hasVariants",
                            widget: "#Switch",
                            label: "form.hasVariantsLabel",
                        },
                    },
                ],
            },
        ],
    },

    // ── Bundle components (type "bundle") ─────────────────────
    {
        render: "#FormWhenFieldValueIn",
        props: {watchField: "type", whenValues: ["bundle"]},
        children: [
            {
                render: "#Field",
                field: {
                    name: "bundleComponents",
                    widget: "#FormRepeater",
                    widgetProps: {
                        title: "form.bundleComponentsSectionTitle",
                        arrayField: "bundleComponents",
                        defaultItem: {product: "", quantity: 1},
                        addLabel: "form.bundleComponentAddRow",
                        removeLabel: "form.bundleComponentRemoveRow",
                        rowTitleFields: ["quantity"],
                        rowTitlePlaceholder: "form.bundleComponentRowTitle",
                        rowTemplate: [
                            {
                                render: "#FormGrid",
                                props: {columns: 3},
                                children: [
                                    {
                                        render: "#Field",
                                        field: {
                                            name: "product",
                                            widget: "#ApiSelect",
                                            label: "form.bundleComponentProductLabel",
                                            placeholder: "form.bundleComponentProductPlaceholder",
                                            required: true,
                                            widgetProps: {apiUrl: "/api/eCommerce/product/select", normalizeEmptyToUndefined: true},
                                        },
                                    },
                                    {
                                        render: "#Field",
                                        field: {
                                            name: "quantity",
                                            widget: "#Input",
                                            label: "form.bundleComponentQuantityLabel",
                                            placeholder: "form.bundleComponentQuantityPlaceholder",
                                            required: true,
                                            widgetProps: {
                                                type: "number",
                                                min: 1,
                                                step: 1,
                                            },
                                        },
                                    },
                                ],
                            },
                        ],
                    },
                },
            },
        ],
    },

    // ── Digital delivery (type "digital") ──────────────────────
    {
        render: "#FormWhenFieldValueIn",
        props: {watchField: "type", whenValues: ["digital"]},
        children: [
            {
                render: "#TitleWithCollapse",
                props: {title: "form.digitalDeliverySectionTitle"},
                children: [
                    {
                        render: "#FormGrid",
                        props: {columns: 3},
                        children: [
                            {
                                render: "#Field",
                                field: {
                                    name: "downloadLimit",
                                    widget: "#Input",
                                    label: "form.downloadLimitLabel",
                                    placeholder: "form.downloadLimitPlaceholder",
                                    widgetProps: {
                                        type: "number",
                                        min: 1,
                                        step: 1,
                                    },
                                },
                            },
                            {
                                render: "#Field",
                                field: {
                                    name: "downloadExpiryDays",
                                    widget: "#Input",
                                    label: "form.downloadExpiryDaysLabel",
                                    placeholder: "form.downloadExpiryDaysPlaceholder",
                                    widgetProps: {
                                        type: "number",
                                        min: 1,
                                        step: 1,
                                    },
                                },
                            },
                        ],
                    },
                ],
            },
        ],
    },

    // ── Shipping ───────────────────────────────────────────────
    {
        render: "#TitleWithCollapse",
        props: {title: "form.shippingSectionTitle"},
        children: [
            {
                render: "#FormGrid",
                props: {columns: 3},
                children: [
                    {
                        render: "#Field",
                        field: {
                            name: "weight",
                            widget: "#Input",
                            label: "form.weightLabel",
                            placeholder: "form.weightPlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                            },
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "weightUnit",
                            widget: "#SimpleSelect",
                            label: "form.weightUnitLabel",
                            placeholder: "form.weightUnitPlaceholder",
                            widgetProps: {
                                options: weightUnitOptions,
                                className: "grow w-full",
                            },
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "dimensions.length",
                            widget: "#Input",
                            label: "form.dimensionLengthLabel",
                            placeholder: "form.dimensionLengthPlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                            },
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "dimensions.width",
                            widget: "#Input",
                            label: "form.dimensionWidthLabel",
                            placeholder: "form.dimensionWidthPlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                            },
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "dimensions.height",
                            widget: "#Input",
                            label: "form.dimensionHeightLabel",
                            placeholder: "form.dimensionHeightPlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                            },
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "dimensionUnit",
                            widget: "#SimpleSelect",
                            label: "form.dimensionUnitLabel",
                            placeholder: "form.dimensionUnitPlaceholder",
                            widgetProps: {
                                options: dimensionUnitOptions,
                                className: "grow w-full",
                            },
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "volumetricWeight",
                            widget: "#Input",
                            label: "form.volumetricWeightLabel",
                            placeholder: "form.volumetricWeightPlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                            },
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "shippingClass",
                            widget: "#Input",
                            label: "form.shippingClassLabel",
                            placeholder: "form.shippingClassPlaceholder",
                            widgetProps: {maxLength: PRODUCT_CODE_MAX},
                        },
                    },
                ],
            },
            {
                render: "#FormGrid",
                props: {columns: 3},
                children: [
                    {
                        render: "#Field",
                        field: {
                            name: "isHazmat",
                            widget: "#Switch",
                            label: "form.isHazmatLabel",
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "requiresShipping",
                            widget: "#Switch",
                            label: "form.requiresShippingLabel",
                        },
                    },
                ],
            },
        ],
    },

    // ── Content ────────────────────────────────────────────────
    {
        render: "#TitleWithCollapse",
        props: {title: "form.contentSectionTitle"},
        children: [
            {
                render: "#Field",
                field: {
                    name: "highlights",
                    widget: "#StringArrayInput",
                    label: "form.highlightsLabel",
                    placeholder: "form.highlightsPlaceholder",
                    widgetProps: {
                        removeTooltipKey: "form.removeHighlight",
                        maxLength: PRODUCT_TITLE_MAX,
                    },
                },
            },
            {
                render: "#Field",
                field: {
                    name: "careInstructions",
                    widget: "#Textarea",
                    label: "form.careInstructionsLabel",
                    placeholder: "form.careInstructionsPlaceholder",
                    widgetProps: {
                        rows: 3,
                        className: "field-sizing-fixed max-h-32 min-h-16 overflow-y-auto",
                        maxLength: PRODUCT_DESCRIPTION_MAX,
                    },
                },
            },
            {
                render: "#Field",
                field: {
                    name: "warranty",
                    widget: "#Input",
                    label: "form.warrantyLabel",
                    placeholder: "form.warrantyPlaceholder",
                    widgetProps: {maxLength: PRODUCT_DESCRIPTION_MAX},
                },
            },
            {
                render: "#Field",
                field: {
                    name: "faqs",
                    widget: "#FormRepeater",
                    widgetProps: {
                        title: "form.faqsSectionTitle",
                        arrayField: "faqs",
                        defaultItem: {question: "", answer: ""},
                        addLabel: "form.faqAddRow",
                        removeLabel: "form.faqRemoveRow",
                        rowTitleFields: ["question"],
                        rowTitlePlaceholder: "form.faqRowTitle",
                        rowTemplate: [
                            {
                                render: "div",
                                props: {className: "space-y-4"},
                                children: [
                                    {
                                        render: "#Field",
                                        field: {
                                            name: "question",
                                            widget: "#Input",
                                            label: "form.faqQuestionLabel",
                                            placeholder: "form.faqQuestionPlaceholder",
                                            required: true,
                                            widgetProps: {maxLength: PRODUCT_TITLE_MAX},
                                        },
                                    },
                                    {
                                        render: "#Field",
                                        field: {
                                            name: "answer",
                                            widget: "#Textarea",
                                            label: "form.faqAnswerLabel",
                                            placeholder: "form.faqAnswerPlaceholder",
                                            required: true,
                                            widgetProps: {
                                                rows: 3,
                                                className: "field-sizing-fixed max-h-32 min-h-16 overflow-y-auto",
                                                maxLength: PRODUCT_DESCRIPTION_MAX,
                                            },
                                        },
                                    },
                                ],
                            },
                        ],
                    },
                },
            },
        ],
    },

    // ── Attributes & specifications ────────────────────────────
    {
        render: "#TitleWithCollapse",
        props: {title: "form.attributesSectionTitle"},
        children: [
            {
                render: "#Field",
                field: {
                    name: "attributes",
                    widget: "#FormRepeater",
                    widgetProps: {
                        title: "form.attributesSectionTitle",
                        arrayField: "attributes",
                        defaultItem: {name: "", values: []},
                        addLabel: "form.attributeAddRow",
                        removeLabel: "form.attributeRemoveRow",
                        rowTitleFields: ["name"],
                        rowTitlePlaceholder: "form.attributeRowTitle",
                        rowTemplate: [
                            {
                                render: "div",
                                props: {className: "space-y-4"},
                                children: [
                                    {
                                        render: "#Field",
                                        field: {
                                            name: "name",
                                            widget: "#Input",
                                            label: "form.attributeNameLabel",
                                            placeholder: "form.attributeNamePlaceholder",
                                            required: true,
                                            widgetProps: {maxLength: PRODUCT_TITLE_MAX},
                                        },
                                    },
                                    {
                                        render: "#Field",
                                        field: {
                                            name: "values",
                                            widget: "#StringArrayInput",
                                            label: "form.attributeValuesLabel",
                                            placeholder: "form.attributeValuesPlaceholder",
                                            widgetProps: {
                                                removeTooltipKey: "form.removeValue",
                                                maxLength: PRODUCT_TITLE_MAX,
                                            },
                                        },
                                    },
                                ],
                            },
                        ],
                    },
                },
            },
            {
                render: "#Field",
                field: {
                    name: "specifications",
                    widget: "#FormRepeater",
                    widgetProps: {
                        title: "form.specificationsSectionTitle",
                        arrayField: "specifications",
                        defaultItem: {label: "", value: ""},
                        addLabel: "form.specificationAddRow",
                        removeLabel: "form.specificationRemoveRow",
                        rowTitleFields: ["label"],
                        rowTitlePlaceholder: "form.specificationRowTitle",
                        rowTemplate: [
                            {
                                render: "div",
                                props: {className: "space-y-4"},
                                children: [
                                    {
                                        render: "#Field",
                                        field: {
                                            name: "label",
                                            widget: "#Input",
                                            label: "form.specLabelLabel",
                                            placeholder: "form.specLabelPlaceholder",
                                            required: true,
                                            widgetProps: {maxLength: PRODUCT_TITLE_MAX},
                                        },
                                    },
                                    {
                                        render: "#Field",
                                        field: {
                                            name: "value",
                                            widget: "#Input",
                                            label: "form.specValueLabel",
                                            placeholder: "form.specValuePlaceholder",
                                            required: true,
                                            widgetProps: {maxLength: PRODUCT_TITLE_MAX},
                                        },
                                    },
                                ],
                            },
                        ],
                    },
                },
            },
        ],
    },

    // ── Merchandising ──────────────────────────────────────────
    {
        render: "#TitleWithCollapse",
        props: {title: "form.merchandisingSectionTitle"},
        children: [
            {
                render: "#Field",
                field: {
                    name: "relatedProducts",
                    widget: "#ObjectIdChipsInput",
                    label: "form.relatedProductsLabel",
                    widgetProps: {
                        apiUrl: "/api/eCommerce/product/select",
                        placeholderKey: "form.selectProduct",
                        removeTooltipKey: "form.removeProduct",
                        selectPageSizeCreate: 50,
                        selectPageSizeEdit: 200,
                        labelRefFormExtraKey: "relatedProducts",
                    },
                },
            },
            {
                render: "#Field",
                field: {
                    name: "upsells",
                    widget: "#ObjectIdChipsInput",
                    label: "form.upsellsLabel",
                    widgetProps: {
                        apiUrl: "/api/eCommerce/product/select",
                        placeholderKey: "form.selectProduct",
                        removeTooltipKey: "form.removeProduct",
                        selectPageSizeCreate: 50,
                        selectPageSizeEdit: 200,
                        labelRefFormExtraKey: "upsells",
                    },
                },
            },
            {
                render: "#Field",
                field: {
                    name: "crossSells",
                    widget: "#ObjectIdChipsInput",
                    label: "form.crossSellsLabel",
                    widgetProps: {
                        apiUrl: "/api/eCommerce/product/select",
                        placeholderKey: "form.selectProduct",
                        removeTooltipKey: "form.removeProduct",
                        selectPageSizeCreate: 50,
                        selectPageSizeEdit: 200,
                        labelRefFormExtraKey: "crossSells",
                    },
                },
            },
            {
                render: "#Field",
                field: {
                    name: "frequentlyBoughtTogether",
                    widget: "#ObjectIdChipsInput",
                    label: "form.frequentlyBoughtTogetherLabel",
                    widgetProps: {
                        apiUrl: "/api/eCommerce/product/select",
                        placeholderKey: "form.selectProduct",
                        removeTooltipKey: "form.removeProduct",
                        selectPageSizeCreate: 50,
                        selectPageSizeEdit: 200,
                        labelRefFormExtraKey: "frequentlyBoughtTogether",
                    },
                },
            },
            {
                render: "#Field",
                field: {
                    name: "badges",
                    widget: "#StringArrayInput",
                    label: "form.badgesLabel",
                    placeholder: "form.badgesPlaceholder",
                    widgetProps: {
                        removeTooltipKey: "form.removeBadge",
                        maxLength: PRODUCT_CODE_MAX,
                    },
                },
            },
        ],
    },

    // ── SEO ────────────────────────────────────────────────────
    {
        render: "#TitleWithCollapse",
        props: {title: "form.seoSectionTitle"},
        children: [
            {
                render: "#FormGrid",
                props: {columns: 3},
                children: [
                    {
                        render: "#Field",
                        field: {
                            name: "seo.metaTitle",
                            widget: "#Input",
                            label: "form.seoMetaTitleLabel",
                            placeholder: "form.seoMetaTitlePlaceholder",
                            widgetProps: {maxLength: PRODUCT_META_TITLE_MAX},
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "seo.canonicalUrl",
                            widget: "#Input",
                            label: "form.seoCanonicalUrlLabel",
                            placeholder: "form.seoCanonicalUrlPlaceholder",
                            widgetProps: {maxLength: PRODUCT_URL_MAX},
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "seo.openGraphTitle",
                            widget: "#Input",
                            label: "form.seoOpenGraphTitleLabel",
                            placeholder: "form.seoOpenGraphTitlePlaceholder",
                            widgetProps: {maxLength: PRODUCT_META_TITLE_MAX},
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "seo.structuredDataType",
                            widget: "#Input",
                            label: "form.seoStructuredDataTypeLabel",
                            placeholder: "form.seoStructuredDataTypePlaceholder",
                            widgetProps: {maxLength: PRODUCT_CODE_MAX},
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "seo.twitterCard",
                            widget: "#SimpleSelect",
                            label: "form.seoTwitterCardLabel",
                            placeholder: "form.seoTwitterCardPlaceholder",
                            widgetProps: {
                                options: twitterCardOptions,
                                className: "grow w-full",
                            },
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "seo.sitemapPriority",
                            widget: "#Input",
                            label: "form.seoSitemapPriorityLabel",
                            placeholder: "form.seoSitemapPriorityPlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                                max: 1,
                                step: 0.1,
                            },
                        },
                    },
                ],
            },
            {
                render: "#Field",
                field: {
                    name: "seo.metaDescription",
                    widget: "#Textarea",
                    label: "form.seoMetaDescriptionLabel",
                    placeholder: "form.seoMetaDescriptionPlaceholder",
                    widgetProps: {
                        rows: 3,
                        className: "field-sizing-fixed max-h-32 min-h-16 overflow-y-auto",
                        maxLength: PRODUCT_META_DESCRIPTION_MAX,
                    },
                },
            },
            {
                render: "#Field",
                field: {
                    name: "seo.openGraphDescription",
                    widget: "#Textarea",
                    label: "form.seoOpenGraphDescriptionLabel",
                    placeholder: "form.seoOpenGraphDescriptionPlaceholder",
                    widgetProps: {
                        rows: 3,
                        className: "field-sizing-fixed max-h-32 min-h-16 overflow-y-auto",
                        maxLength: PRODUCT_META_DESCRIPTION_MAX,
                    },
                },
            },
            {
                render: "#Field",
                field: {
                    name: "seo.metaKeywords",
                    widget: "#StringArrayInput",
                    label: "form.seoMetaKeywordsLabel",
                    placeholder: "form.seoMetaKeywordsPlaceholder",
                    widgetProps: {
                        removeTooltipKey: "form.removeKeyword",
                        maxLength: PRODUCT_TITLE_MAX,
                    },
                },
            },
            {
                render: "#FormGrid",
                props: {columns: 3},
                children: [
                    {
                        render: "#Field",
                        field: {
                            name: "seo.sitemapInclude",
                            widget: "#Switch",
                            label: "form.seoSitemapIncludeLabel",
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "seo.noIndex",
                            widget: "#Switch",
                            label: "form.seoNoIndexLabel",
                        },
                    },
                ],
            },
        ],
    },

    // ── Visibility ─────────────────────────────────────────────
    {
        render: "#TitleWithCollapse",
        props: {title: "form.visibilitySectionTitle"},
        children: [
            {
                render: "#FormGrid",
                props: {columns: 3},
                children: [
                    {
                        render: "#Field",
                        field: {
                            name: "publishedAt",
                            widget: "#DateInput",
                            label: "form.publishedAtLabel",
                            placeholder: "form.publishedAtPlaceholder",
                            widgetProps: {valueFormat: "YYYY-MM-DD HH:mm"},
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "featured",
                            widget: "#Switch",
                            label: "form.featuredLabel",
                        },
                    },
                    {
                        render: "#Field",
                        field: {
                            name: "availableForSale",
                            widget: "#Switch",
                            label: "form.availableForSaleLabel",
                        },
                    },
                ],
            },
        ],
    },

];

const productEditFormNodes: ViewConfig["nodes"] = [
    // ── General ────────────────────────────────────────────────
    {
        render: "#TitleWithCollapse",
        props: {title: "form.generalSectionTitle", defaultOpen: true},
        permissions: {readAny: ["title","type","brand","vendor","shortDescription","description","tags"], writeAny: ["title","type","brand","vendor","shortDescription","description","tags"]},
        children: [
            {
                render: "#FormGrid",
                props: {columns: 3},
                children: [
                    {
                        render: "#Field",
                        permissions: {read: "title", write: "title"},
                        field: {
                            name: "title",
                            widget: "#Input",
                            label: "form.titleLabel",
                            placeholder: "form.titlePlaceholder",
                            required: true,
                            widgetProps: {maxLength: PRODUCT_TITLE_MAX},
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "type", write: "type"},
                        field: {
                            name: "type",
                            widget: "#SimpleSelect",
                            label: "form.typeLabel",
                            placeholder: "form.typePlaceholder",
                            required: true,
                            widgetProps: {
                                options: productTypeOptions,
                                className: "grow w-full",
                            },
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "brand", write: "brand"},
                        field: {
                            name: "brand",
                            widget: "#Input",
                            label: "form.brandLabel",
                            placeholder: "form.brandPlaceholder",
                            widgetProps: {maxLength: PRODUCT_TITLE_MAX},
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "vendor", write: "vendor"},
                        field: {
                            name: "vendor",
                            widget: "#Input",
                            label: "form.vendorLabel",
                            placeholder: "form.vendorPlaceholder",
                            widgetProps: {maxLength: PRODUCT_TITLE_MAX},
                        },
                    },
                ],
            },
            {
                render: "#Field",
                permissions: {read: "shortDescription", write: "shortDescription"},
                field: {
                    name: "shortDescription",
                    widget: "#Textarea",
                    label: "form.shortDescriptionLabel",
                    placeholder: "form.shortDescriptionPlaceholder",
                    widgetProps: {
                        rows: 3,
                        className: "field-sizing-fixed max-h-32 min-h-16 overflow-y-auto",
                        maxLength: PRODUCT_DESCRIPTION_MAX,
                    },
                },
            },
            {
                render: "#Field",
                permissions: {read: "description", write: "description"},
                field: {
                    name: "description",
                    widget: "#Textarea",
                    label: "form.descriptionLabel",
                    placeholder: "form.descriptionPlaceholder",
                    widgetProps: {
                        rows: 6,
                        className: "field-sizing-fixed max-h-56 min-h-24 overflow-y-auto",
                        maxLength: PRODUCT_DESCRIPTION_MAX,
                    },
                },
            },
            {
                render: "#Field",
                permissions: {read: "tags", write: "tags"},
                field: {
                    name: "tags",
                    widget: "#StringArrayInput",
                    label: "form.tagsLabel",
                    placeholder: "form.tagsPlaceholder",
                    widgetProps: {
                        removeTooltipKey: "form.removeTag",
                        maxLength: PRODUCT_TITLE_MAX,
                    },
                },
            },
        ],
    },

    // ── Media ──────────────────────────────────────────────────
    {
        render: "#TitleWithCollapse",
        props: {title: "form.mediaSectionTitle"},
        permissions: {readAny: ["mainImage","gallery","videos","documents","videoUrls"], writeAny: ["mainImage","gallery","videos","documents","videoUrls"]},
        children: [
            {
                render: "#Field",
                permissions: {read: "mainImage", write: "mainImage"},
                field: {
                    name: "mainImage",
                    widget: "#MediaField",
                    label: "form.mainImageLabel",
                    widgetProps: {
                        mediaType: "image",
                        mode: "single",
                    },
                },
            },
            {
                render: "#Field",
                permissions: {read: "gallery", write: "gallery"},
                field: {
                    name: "gallery",
                    widget: "#MediaField",
                    label: "form.galleryLabel",
                    widgetProps: {
                        mediaType: "image",
                        mode: "multiple",
                        maxCount: 20,
                    },
                },
            },
            {
                render: "#Field",
                permissions: {read: "videos", write: "videos"},
                field: {
                    name: "videos",
                    widget: "#MediaField",
                    label: "form.videosLabel",
                    widgetProps: {
                        mediaType: "video",
                        mode: "multiple",
                        maxCount: 3,
                    },
                },
            },
            {
                render: "#Field",
                permissions: {read: "documents", write: "documents"},
                field: {
                    name: "documents",
                    widget: "#MediaField",
                    label: "form.documentsLabel",
                    widgetProps: {
                        mediaType: "file",
                        mode: "multiple",
                        maxCount: 20,
                    },
                },
            },
            {
                render: "#Field",
                permissions: {read: "videoUrls", write: "videoUrls"},
                field: {
                    name: "videoUrls",
                    widget: "#StringArrayInput",
                    label: "form.videoUrlsLabel",
                    placeholder: "form.videoUrlPlaceholder",
                    widgetProps: {
                        removeTooltipKey: "form.removeVideoUrl",
                        maxLength: PRODUCT_URL_MAX,
                    },
                },
            },
        ],
    },

    // ── Pricing ────────────────────────────────────────────────
    {
        render: "#TitleWithCollapse",
        props: {title: "form.pricingSectionTitle"},
        permissions: {readAny: ["price","compareAtPrice","costPrice","msrp","currency","saleStartsAt","saleEndsAt","minOrderQty","maxOrderQty","stepQty","taxable","taxClass"], writeAny: ["price","compareAtPrice","costPrice","msrp","currency","saleStartsAt","saleEndsAt","minOrderQty","maxOrderQty","stepQty","taxable","taxClass"]},
        children: [
            {
                render: "#FormGrid",
                props: {columns: 3},
                children: [
                    {
                        render: "#Field",
                        permissions: {read: "currency", write: "currency"},
                        field: {
                            name: "currency",
                            widget: "#ApiSelect",
                            label: "form.currencyLabel",
                            placeholder: "form.currencyPlaceholder",
                            widgetProps: {
                                apiUrl: "/api/finance/currency/select",
                                normalizeEmptyToUndefined: true,
                                defaultOptionsFormExtraKey: "currencyDefaultOptions",
                            },
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "price", write: "price"},
                        field: {
                            name: "price",
                            widget: "#Input",
                            label: "form.priceLabel",
                            placeholder: "form.pricePlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                            },
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "compareAtPrice", write: "compareAtPrice"},
                        field: {
                            name: "compareAtPrice",
                            widget: "#Input",
                            label: "form.compareAtPriceLabel",
                            placeholder: "form.compareAtPricePlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                            },
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "costPrice", write: "costPrice"},
                        field: {
                            name: "costPrice",
                            widget: "#Input",
                            label: "form.costPriceLabel",
                            placeholder: "form.costPricePlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                            },
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "msrp", write: "msrp"},
                        field: {
                            name: "msrp",
                            widget: "#Input",
                            label: "form.msrpLabel",
                            placeholder: "form.msrpPlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                            },
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "saleStartsAt", write: "saleStartsAt"},
                        field: {
                            name: "saleStartsAt",
                            widget: "#DateInput",
                            label: "form.saleStartsAtLabel",
                            placeholder: "form.saleStartsAtPlaceholder",
                            widgetProps: {valueFormat: "YYYY-MM-DD HH:mm"},
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "saleEndsAt", write: "saleEndsAt"},
                        field: {
                            name: "saleEndsAt",
                            widget: "#DateInput",
                            label: "form.saleEndsAtLabel",
                            placeholder: "form.saleEndsAtPlaceholder",
                            widgetProps: {valueFormat: "YYYY-MM-DD HH:mm"},
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "minOrderQty", write: "minOrderQty"},
                        field: {
                            name: "minOrderQty",
                            widget: "#Input",
                            label: "form.minOrderQtyLabel",
                            placeholder: "form.minOrderQtyPlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                                step: 1,
                            },
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "maxOrderQty", write: "maxOrderQty"},
                        field: {
                            name: "maxOrderQty",
                            widget: "#Input",
                            label: "form.maxOrderQtyLabel",
                            placeholder: "form.maxOrderQtyPlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                                step: 1,
                            },
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "stepQty", write: "stepQty"},
                        field: {
                            name: "stepQty",
                            widget: "#Input",
                            label: "form.stepQtyLabel",
                            placeholder: "form.stepQtyPlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                                step: 1,
                            },
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "taxClass", write: "taxClass"},
                        field: {
                            name: "taxClass",
                            widget: "#Input",
                            label: "form.taxClassLabel",
                            placeholder: "form.taxClassPlaceholder",
                            widgetProps: {maxLength: PRODUCT_CODE_MAX},
                        },
                    },
                ],
            },
            {
                render: "#FormGrid",
                props: {columns: 3},
                children: [
                    {
                        render: "#Field",
                        permissions: {read: "taxable", write: "taxable"},
                        field: {
                            name: "taxable",
                            widget: "#Switch",
                            label: "form.taxableLabel",
                        },
                    },
                ],
            },
        ],
    },

    // ── Inventory ──────────────────────────────────────────────
    {
        render: "#TitleWithCollapse",
        props: {title: "form.inventorySectionTitle"},
        permissions: {readAny: ["trackInventory","allowBackorder","lowStockThreshold","safetyStock","backorderLimit","preorderEnabled","preorderAvailableAt"], writeAny: ["trackInventory","allowBackorder","lowStockThreshold","safetyStock","backorderLimit","preorderEnabled","preorderAvailableAt"]},
        children: [
            {
                render: "#FormGrid",
                props: {columns: 3},
                children: [
                    {
                        render: "#Field",
                        permissions: {read: "lowStockThreshold", write: "lowStockThreshold"},
                        field: {
                            name: "lowStockThreshold",
                            widget: "#Input",
                            label: "form.lowStockThresholdLabel",
                            placeholder: "form.lowStockThresholdPlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                                step: 1,
                            },
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "safetyStock", write: "safetyStock"},
                        field: {
                            name: "safetyStock",
                            widget: "#Input",
                            label: "form.safetyStockLabel",
                            placeholder: "form.safetyStockPlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                                step: 1,
                            },
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "backorderLimit", write: "backorderLimit"},
                        field: {
                            name: "backorderLimit",
                            widget: "#Input",
                            label: "form.backorderLimitLabel",
                            placeholder: "form.backorderLimitPlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                                step: 1,
                            },
                        },
                    },
                ],
            },
            {
                render: "#FormGrid",
                props: {columns: 3},
                children: [
                    {
                        render: "#Field",
                        permissions: {read: "trackInventory", write: "trackInventory"},
                        field: {
                            name: "trackInventory",
                            widget: "#Switch",
                            label: "form.trackInventoryLabel",
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "allowBackorder", write: "allowBackorder"},
                        field: {
                            name: "allowBackorder",
                            widget: "#Switch",
                            label: "form.allowBackorderLabel",
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "preorderEnabled", write: "preorderEnabled"},
                        field: {
                            name: "preorderEnabled",
                            widget: "#Switch",
                            label: "form.preorderEnabledLabel",
                        },
                    },
                ],
            },
            {
                render: "#FormWhenFieldValueIn",
                props: {watchField: "preorderEnabled", whenValues: ["true"], clearFields: ["preorderAvailableAt"]},
                children: [
                    {
                        render: "#Field",
                        permissions: {read: "preorderAvailableAt", write: "preorderAvailableAt"},
                        field: {
                            name: "preorderAvailableAt",
                            widget: "#DateInput",
                            label: "form.preorderAvailableAtLabel",
                            placeholder: "form.preorderAvailableAtPlaceholder",
                            widgetProps: {valueFormat: "YYYY-MM-DD HH:mm"},
                        },
                    },
                ],
            },
        ],
    },

    // ── Identifiers ────────────────────────────────────────────
    {
        render: "#TitleWithCollapse",
        props: {title: "form.identifiersSectionTitle"},
        permissions: {readAny: ["sku","barcode","gtin","upc","ean","isbn","mpn","hsCode","countryOfOrigin"], writeAny: ["sku","barcode","gtin","upc","ean","isbn","mpn","hsCode","countryOfOrigin"]},
        children: [
            {
                render: "#FormGrid",
                props: {columns: 3},
                children: [
                    {
                        render: "#Field",
                        permissions: {read: "sku", write: "sku"},
                        field: {
                            name: "sku",
                            widget: "#Input",
                            label: "form.skuLabel",
                            placeholder: "form.skuPlaceholder",
                            widgetProps: {maxLength: PRODUCT_SKU_MAX},
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "barcode", write: "barcode"},
                        field: {
                            name: "barcode",
                            widget: "#Input",
                            label: "form.barcodeLabel",
                            placeholder: "form.barcodePlaceholder",
                            widgetProps: {maxLength: PRODUCT_CODE_MAX},
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "gtin", write: "gtin"},
                        field: {
                            name: "gtin",
                            widget: "#Input",
                            label: "form.gtinLabel",
                            placeholder: "form.gtinPlaceholder",
                            widgetProps: {maxLength: PRODUCT_CODE_MAX},
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "upc", write: "upc"},
                        field: {
                            name: "upc",
                            widget: "#Input",
                            label: "form.upcLabel",
                            placeholder: "form.upcPlaceholder",
                            widgetProps: {maxLength: PRODUCT_CODE_MAX},
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "ean", write: "ean"},
                        field: {
                            name: "ean",
                            widget: "#Input",
                            label: "form.eanLabel",
                            placeholder: "form.eanPlaceholder",
                            widgetProps: {maxLength: PRODUCT_CODE_MAX},
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "isbn", write: "isbn"},
                        field: {
                            name: "isbn",
                            widget: "#Input",
                            label: "form.isbnLabel",
                            placeholder: "form.isbnPlaceholder",
                            widgetProps: {maxLength: PRODUCT_CODE_MAX},
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "mpn", write: "mpn"},
                        field: {
                            name: "mpn",
                            widget: "#Input",
                            label: "form.mpnLabel",
                            placeholder: "form.mpnPlaceholder",
                            widgetProps: {maxLength: PRODUCT_CODE_MAX},
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "hsCode", write: "hsCode"},
                        field: {
                            name: "hsCode",
                            widget: "#Input",
                            label: "form.hsCodeLabel",
                            placeholder: "form.hsCodePlaceholder",
                            widgetProps: {maxLength: PRODUCT_CODE_MAX},
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "countryOfOrigin", write: "countryOfOrigin"},
                        field: {
                            name: "countryOfOrigin",
                            widget: "#Input",
                            label: "form.countryOfOriginLabel",
                            placeholder: "form.countryOfOriginPlaceholder",
                            widgetProps: {maxLength: PRODUCT_TITLE_MAX},
                        },
                    },
                ],
            },
        ],
    },

    // ── Organization ───────────────────────────────────────────
    {
        render: "#TitleWithCollapse",
        props: {title: "form.organizationSectionTitle"},
        permissions: {readAny: ["categories","collections"], writeAny: ["categories","collections"]},
        children: [
            {
                render: "#Field",
                permissions: {read: "categories", write: "categories"},
                field: {
                    name: "categories",
                    widget: "#ObjectIdChipsInput",
                    label: "form.categoriesLabel",
                    widgetProps: {apiUrl: "/api/eCommerce/category/select", postBody: {inShopBranches: true}, placeholderKey: "form.selectCategory", removeTooltipKey: "form.removeCategory", selectPageSizeCreate: 50, selectPageSizeEdit: 200, labelRefFormExtraKey: "categories"},
                },
            },
            {
                render: "#Field",
                permissions: {read: "collections", write: "collections"},
                field: {
                    name: "collections",
                    widget: "#ObjectIdChipsInput",
                    label: "form.collectionsLabel",
                    widgetProps: {apiUrl: "/api/eCommerce/collection/select", placeholderKey: "form.selectCollection", removeTooltipKey: "form.removeCollection", selectPageSizeCreate: 50, selectPageSizeEdit: 200, labelRefFormExtraKey: "collections"},
                },
            },
        ],
    },

    // ── Variants & options ─────────────────────────────────────
    {
        render: "#TitleWithCollapse",
        props: {title: "form.variantsSectionTitle"},
        permissions: {readAny: ["hasVariants","variantOptions"], writeAny: ["hasVariants","variantOptions"]},
        children: [
            {
                render: "#Field",
                permissions: {read: "variantOptions", write: "variantOptions"},
                field: {
                    name: "variantOptions",
                    widget: "#ObjectIdChipsInput",
                    label: "form.variantOptionsLabel",
                    widgetProps: {apiUrl: "/api/eCommerce/productAttribute/select", placeholderKey: "form.selectAttribute", removeTooltipKey: "form.removeAttribute", selectPageSizeCreate: 50, selectPageSizeEdit: 200, labelRefFormExtraKey: "variantOptions"},
                },
            },
            {
                render: "#FormGrid",
                props: {columns: 3},
                children: [
                    {
                        render: "#Field",
                        permissions: {read: "hasVariants", write: "hasVariants"},
                        field: {
                            name: "hasVariants",
                            widget: "#Switch",
                            label: "form.hasVariantsLabel",
                        },
                    },
                ],
            },
        ],
    },

    // ── Bundle components (type "bundle") ─────────────────────
    {
        render: "#FormWhenFieldValueIn",
        permissions: {readAny: ["bundleComponents"], writeAny: ["bundleComponents"]},
        props: {watchField: "type", whenValues: ["bundle"]},
        children: [
            {
                render: "#Field",
                permissions: {read: "bundleComponents", write: "bundleComponents"},
                field: {
                    name: "bundleComponents",
                    widget: "#FormRepeater",
                    widgetProps: {
                        title: "form.bundleComponentsSectionTitle",
                        arrayField: "bundleComponents",
                        defaultItem: {product: "", quantity: 1},
                        addLabel: "form.bundleComponentAddRow",
                        removeLabel: "form.bundleComponentRemoveRow",
                        rowTitleFields: ["quantity"],
                        rowTitlePlaceholder: "form.bundleComponentRowTitle",
                        rowTemplate: [
                            {
                                render: "#FormGrid",
                                props: {columns: 3},
                                children: [
                                    {
                                        render: "#Field",
                                        permissions: {read: "bundleComponents", write: "bundleComponents"},
                                        field: {
                                            name: "product",
                                            widget: "#ApiSelect",
                                            label: "form.bundleComponentProductLabel",
                                            placeholder: "form.bundleComponentProductPlaceholder",
                                            required: true,
                                            widgetProps: {apiUrl: "/api/eCommerce/product/select", normalizeEmptyToUndefined: true},
                                        },
                                    },
                                    {
                                        render: "#Field",
                                        permissions: {read: "bundleComponents", write: "bundleComponents"},
                                        field: {
                                            name: "quantity",
                                            widget: "#Input",
                                            label: "form.bundleComponentQuantityLabel",
                                            placeholder: "form.bundleComponentQuantityPlaceholder",
                                            required: true,
                                            widgetProps: {
                                                type: "number",
                                                min: 1,
                                                step: 1,
                                            },
                                        },
                                    },
                                ],
                            },
                        ],
                    },
                },
            },
        ],
    },

    // ── Digital delivery (type "digital") ──────────────────────
    {
        render: "#FormWhenFieldValueIn",
        permissions: {readAny: ["downloadLimit", "downloadExpiryDays"], writeAny: ["downloadLimit", "downloadExpiryDays"]},
        props: {watchField: "type", whenValues: ["digital"]},
        children: [
            {
                render: "#TitleWithCollapse",
                props: {title: "form.digitalDeliverySectionTitle"},
                children: [
                    {
                        render: "#FormGrid",
                        props: {columns: 3},
                        children: [
                            {
                                render: "#Field",
                                permissions: {read: "downloadLimit", write: "downloadLimit"},
                                field: {
                                    name: "downloadLimit",
                                    widget: "#Input",
                                    label: "form.downloadLimitLabel",
                                    placeholder: "form.downloadLimitPlaceholder",
                                    widgetProps: {
                                        type: "number",
                                        min: 1,
                                        step: 1,
                                    },
                                },
                            },
                            {
                                render: "#Field",
                                permissions: {read: "downloadExpiryDays", write: "downloadExpiryDays"},
                                field: {
                                    name: "downloadExpiryDays",
                                    widget: "#Input",
                                    label: "form.downloadExpiryDaysLabel",
                                    placeholder: "form.downloadExpiryDaysPlaceholder",
                                    widgetProps: {
                                        type: "number",
                                        min: 1,
                                        step: 1,
                                    },
                                },
                            },
                        ],
                    },
                ],
            },
        ],
    },

    // ── Shipping ───────────────────────────────────────────────
    {
        render: "#TitleWithCollapse",
        props: {title: "form.shippingSectionTitle"},
        permissions: {readAny: ["weight","weightUnit","dimensions.length","dimensions.width","dimensions.height","dimensionUnit","volumetricWeight","shippingClass","isHazmat","requiresShipping"], writeAny: ["weight","weightUnit","dimensions.length","dimensions.width","dimensions.height","dimensionUnit","volumetricWeight","shippingClass","isHazmat","requiresShipping"]},
        children: [
            {
                render: "#FormGrid",
                props: {columns: 3},
                children: [
                    {
                        render: "#Field",
                        permissions: {read: "weight", write: "weight"},
                        field: {
                            name: "weight",
                            widget: "#Input",
                            label: "form.weightLabel",
                            placeholder: "form.weightPlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                            },
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "weightUnit", write: "weightUnit"},
                        field: {
                            name: "weightUnit",
                            widget: "#SimpleSelect",
                            label: "form.weightUnitLabel",
                            placeholder: "form.weightUnitPlaceholder",
                            widgetProps: {
                                options: weightUnitOptions,
                                className: "grow w-full",
                            },
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "dimensions.length", write: "dimensions.length"},
                        field: {
                            name: "dimensions.length",
                            widget: "#Input",
                            label: "form.dimensionLengthLabel",
                            placeholder: "form.dimensionLengthPlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                            },
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "dimensions.width", write: "dimensions.width"},
                        field: {
                            name: "dimensions.width",
                            widget: "#Input",
                            label: "form.dimensionWidthLabel",
                            placeholder: "form.dimensionWidthPlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                            },
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "dimensions.height", write: "dimensions.height"},
                        field: {
                            name: "dimensions.height",
                            widget: "#Input",
                            label: "form.dimensionHeightLabel",
                            placeholder: "form.dimensionHeightPlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                            },
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "dimensionUnit", write: "dimensionUnit"},
                        field: {
                            name: "dimensionUnit",
                            widget: "#SimpleSelect",
                            label: "form.dimensionUnitLabel",
                            placeholder: "form.dimensionUnitPlaceholder",
                            widgetProps: {
                                options: dimensionUnitOptions,
                                className: "grow w-full",
                            },
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "volumetricWeight", write: "volumetricWeight"},
                        field: {
                            name: "volumetricWeight",
                            widget: "#Input",
                            label: "form.volumetricWeightLabel",
                            placeholder: "form.volumetricWeightPlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                            },
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "shippingClass", write: "shippingClass"},
                        field: {
                            name: "shippingClass",
                            widget: "#Input",
                            label: "form.shippingClassLabel",
                            placeholder: "form.shippingClassPlaceholder",
                            widgetProps: {maxLength: PRODUCT_CODE_MAX},
                        },
                    },
                ],
            },
            {
                render: "#FormGrid",
                props: {columns: 3},
                children: [
                    {
                        render: "#Field",
                        permissions: {read: "isHazmat", write: "isHazmat"},
                        field: {
                            name: "isHazmat",
                            widget: "#Switch",
                            label: "form.isHazmatLabel",
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "requiresShipping", write: "requiresShipping"},
                        field: {
                            name: "requiresShipping",
                            widget: "#Switch",
                            label: "form.requiresShippingLabel",
                        },
                    },
                ],
            },
        ],
    },

    // ── Content ────────────────────────────────────────────────
    {
        render: "#TitleWithCollapse",
        props: {title: "form.contentSectionTitle"},
        permissions: {readAny: ["highlights","careInstructions","warranty","faqs"], writeAny: ["highlights","careInstructions","warranty","faqs"]},
        children: [
            {
                render: "#Field",
                permissions: {read: "highlights", write: "highlights"},
                field: {
                    name: "highlights",
                    widget: "#StringArrayInput",
                    label: "form.highlightsLabel",
                    placeholder: "form.highlightsPlaceholder",
                    widgetProps: {
                        removeTooltipKey: "form.removeHighlight",
                        maxLength: PRODUCT_TITLE_MAX,
                    },
                },
            },
            {
                render: "#Field",
                permissions: {read: "careInstructions", write: "careInstructions"},
                field: {
                    name: "careInstructions",
                    widget: "#Textarea",
                    label: "form.careInstructionsLabel",
                    placeholder: "form.careInstructionsPlaceholder",
                    widgetProps: {
                        rows: 3,
                        className: "field-sizing-fixed max-h-32 min-h-16 overflow-y-auto",
                        maxLength: PRODUCT_DESCRIPTION_MAX,
                    },
                },
            },
            {
                render: "#Field",
                permissions: {read: "warranty", write: "warranty"},
                field: {
                    name: "warranty",
                    widget: "#Input",
                    label: "form.warrantyLabel",
                    placeholder: "form.warrantyPlaceholder",
                    widgetProps: {maxLength: PRODUCT_DESCRIPTION_MAX},
                },
            },
            {
                render: "#Field",
                permissions: {read: "faqs", write: "faqs"},
                field: {
                    name: "faqs",
                    widget: "#FormRepeater",
                    widgetProps: {
                        title: "form.faqsSectionTitle",
                        arrayField: "faqs",
                        defaultItem: {question: "", answer: ""},
                        addLabel: "form.faqAddRow",
                        removeLabel: "form.faqRemoveRow",
                        rowTitleFields: ["question"],
                        rowTitlePlaceholder: "form.faqRowTitle",
                        rowTemplate: [
                            {
                                render: "div",
                                props: {className: "space-y-4"},
                                children: [
                                    {
                                        render: "#Field",
                                        permissions: {read: "faqs", write: "faqs"},
                                        field: {
                                            name: "question",
                                            widget: "#Input",
                                            label: "form.faqQuestionLabel",
                                            placeholder: "form.faqQuestionPlaceholder",
                                            required: true,
                                            widgetProps: {maxLength: PRODUCT_TITLE_MAX},
                                        },
                                    },
                                    {
                                        render: "#Field",
                                        permissions: {read: "faqs", write: "faqs"},
                                        field: {
                                            name: "answer",
                                            widget: "#Textarea",
                                            label: "form.faqAnswerLabel",
                                            placeholder: "form.faqAnswerPlaceholder",
                                            required: true,
                                            widgetProps: {
                                                rows: 3,
                                                className: "field-sizing-fixed max-h-32 min-h-16 overflow-y-auto",
                                                maxLength: PRODUCT_DESCRIPTION_MAX,
                                            },
                                        },
                                    },
                                ],
                            },
                        ],
                    },
                },
            },
        ],
    },

    // ── Attributes & specifications ────────────────────────────
    {
        render: "#TitleWithCollapse",
        props: {title: "form.attributesSectionTitle"},
        permissions: {readAny: ["attributes","specifications"], writeAny: ["attributes","specifications"]},
        children: [
            {
                render: "#Field",
                permissions: {read: "attributes", write: "attributes"},
                field: {
                    name: "attributes",
                    widget: "#FormRepeater",
                    widgetProps: {
                        title: "form.attributesSectionTitle",
                        arrayField: "attributes",
                        defaultItem: {name: "", values: []},
                        addLabel: "form.attributeAddRow",
                        removeLabel: "form.attributeRemoveRow",
                        rowTitleFields: ["name"],
                        rowTitlePlaceholder: "form.attributeRowTitle",
                        rowTemplate: [
                            {
                                render: "div",
                                props: {className: "space-y-4"},
                                children: [
                                    {
                                        render: "#Field",
                                        permissions: {read: "attributes", write: "attributes"},
                                        field: {
                                            name: "name",
                                            widget: "#Input",
                                            label: "form.attributeNameLabel",
                                            placeholder: "form.attributeNamePlaceholder",
                                            required: true,
                                            widgetProps: {maxLength: PRODUCT_TITLE_MAX},
                                        },
                                    },
                                    {
                                        render: "#Field",
                                        permissions: {read: "attributes", write: "attributes"},
                                        field: {
                                            name: "values",
                                            widget: "#StringArrayInput",
                                            label: "form.attributeValuesLabel",
                                            placeholder: "form.attributeValuesPlaceholder",
                                            widgetProps: {
                                                removeTooltipKey: "form.removeValue",
                                                maxLength: PRODUCT_TITLE_MAX,
                                            },
                                        },
                                    },
                                ],
                            },
                        ],
                    },
                },
            },
            {
                render: "#Field",
                permissions: {read: "specifications", write: "specifications"},
                field: {
                    name: "specifications",
                    widget: "#FormRepeater",
                    widgetProps: {
                        title: "form.specificationsSectionTitle",
                        arrayField: "specifications",
                        defaultItem: {label: "", value: ""},
                        addLabel: "form.specificationAddRow",
                        removeLabel: "form.specificationRemoveRow",
                        rowTitleFields: ["label"],
                        rowTitlePlaceholder: "form.specificationRowTitle",
                        rowTemplate: [
                            {
                                render: "div",
                                props: {className: "space-y-4"},
                                children: [
                                    {
                                        render: "#Field",
                                        permissions: {read: "specifications", write: "specifications"},
                                        field: {
                                            name: "label",
                                            widget: "#Input",
                                            label: "form.specLabelLabel",
                                            placeholder: "form.specLabelPlaceholder",
                                            required: true,
                                            widgetProps: {maxLength: PRODUCT_TITLE_MAX},
                                        },
                                    },
                                    {
                                        render: "#Field",
                                        permissions: {read: "specifications", write: "specifications"},
                                        field: {
                                            name: "value",
                                            widget: "#Input",
                                            label: "form.specValueLabel",
                                            placeholder: "form.specValuePlaceholder",
                                            required: true,
                                            widgetProps: {maxLength: PRODUCT_TITLE_MAX},
                                        },
                                    },
                                ],
                            },
                        ],
                    },
                },
            },
        ],
    },

    // ── Merchandising ──────────────────────────────────────────
    {
        render: "#TitleWithCollapse",
        props: {title: "form.merchandisingSectionTitle"},
        permissions: {readAny: ["relatedProducts","upsells","crossSells","frequentlyBoughtTogether","badges"], writeAny: ["relatedProducts","upsells","crossSells","frequentlyBoughtTogether","badges"]},
        children: [
            {
                render: "#Field",
                permissions: {read: "relatedProducts", write: "relatedProducts"},
                field: {
                    name: "relatedProducts",
                    widget: "#ObjectIdChipsInput",
                    label: "form.relatedProductsLabel",
                    widgetProps: {
                        apiUrl: "/api/eCommerce/product/select",
                        placeholderKey: "form.selectProduct",
                        removeTooltipKey: "form.removeProduct",
                        selectPageSizeCreate: 50,
                        selectPageSizeEdit: 200,
                        labelRefFormExtraKey: "relatedProducts",
                    },
                },
            },
            {
                render: "#Field",
                permissions: {read: "upsells", write: "upsells"},
                field: {
                    name: "upsells",
                    widget: "#ObjectIdChipsInput",
                    label: "form.upsellsLabel",
                    widgetProps: {
                        apiUrl: "/api/eCommerce/product/select",
                        placeholderKey: "form.selectProduct",
                        removeTooltipKey: "form.removeProduct",
                        selectPageSizeCreate: 50,
                        selectPageSizeEdit: 200,
                        labelRefFormExtraKey: "upsells",
                    },
                },
            },
            {
                render: "#Field",
                permissions: {read: "crossSells", write: "crossSells"},
                field: {
                    name: "crossSells",
                    widget: "#ObjectIdChipsInput",
                    label: "form.crossSellsLabel",
                    widgetProps: {
                        apiUrl: "/api/eCommerce/product/select",
                        placeholderKey: "form.selectProduct",
                        removeTooltipKey: "form.removeProduct",
                        selectPageSizeCreate: 50,
                        selectPageSizeEdit: 200,
                        labelRefFormExtraKey: "crossSells",
                    },
                },
            },
            {
                render: "#Field",
                permissions: {read: "frequentlyBoughtTogether", write: "frequentlyBoughtTogether"},
                field: {
                    name: "frequentlyBoughtTogether",
                    widget: "#ObjectIdChipsInput",
                    label: "form.frequentlyBoughtTogetherLabel",
                    widgetProps: {
                        apiUrl: "/api/eCommerce/product/select",
                        placeholderKey: "form.selectProduct",
                        removeTooltipKey: "form.removeProduct",
                        selectPageSizeCreate: 50,
                        selectPageSizeEdit: 200,
                        labelRefFormExtraKey: "frequentlyBoughtTogether",
                    },
                },
            },
            {
                render: "#Field",
                permissions: {read: "badges", write: "badges"},
                field: {
                    name: "badges",
                    widget: "#StringArrayInput",
                    label: "form.badgesLabel",
                    placeholder: "form.badgesPlaceholder",
                    widgetProps: {
                        removeTooltipKey: "form.removeBadge",
                        maxLength: PRODUCT_CODE_MAX,
                    },
                },
            },
        ],
    },

    // ── SEO ────────────────────────────────────────────────────
    {
        render: "#TitleWithCollapse",
        props: {title: "form.seoSectionTitle"},
        permissions: {readAny: ["seo.metaTitle","seo.canonicalUrl","seo.openGraphTitle","seo.structuredDataType","seo.twitterCard","seo.sitemapPriority","seo.sitemapInclude","seo.noIndex","seo.metaDescription","seo.openGraphDescription","seo.metaKeywords"], writeAny: ["seo.metaTitle","seo.canonicalUrl","seo.openGraphTitle","seo.structuredDataType","seo.twitterCard","seo.sitemapPriority","seo.sitemapInclude","seo.noIndex","seo.metaDescription","seo.openGraphDescription","seo.metaKeywords"]},
        children: [
            {
                render: "#FormGrid",
                props: {columns: 3},
                children: [
                    {
                        render: "#Field",
                        permissions: {read: "seo.metaTitle", write: "seo.metaTitle"},
                        field: {
                            name: "seo.metaTitle",
                            widget: "#Input",
                            label: "form.seoMetaTitleLabel",
                            placeholder: "form.seoMetaTitlePlaceholder",
                            widgetProps: {maxLength: PRODUCT_META_TITLE_MAX},
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "seo.canonicalUrl", write: "seo.canonicalUrl"},
                        field: {
                            name: "seo.canonicalUrl",
                            widget: "#Input",
                            label: "form.seoCanonicalUrlLabel",
                            placeholder: "form.seoCanonicalUrlPlaceholder",
                            widgetProps: {maxLength: PRODUCT_URL_MAX},
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "seo.openGraphTitle", write: "seo.openGraphTitle"},
                        field: {
                            name: "seo.openGraphTitle",
                            widget: "#Input",
                            label: "form.seoOpenGraphTitleLabel",
                            placeholder: "form.seoOpenGraphTitlePlaceholder",
                            widgetProps: {maxLength: PRODUCT_META_TITLE_MAX},
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "seo.structuredDataType", write: "seo.structuredDataType"},
                        field: {
                            name: "seo.structuredDataType",
                            widget: "#Input",
                            label: "form.seoStructuredDataTypeLabel",
                            placeholder: "form.seoStructuredDataTypePlaceholder",
                            widgetProps: {maxLength: PRODUCT_CODE_MAX},
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "seo.twitterCard", write: "seo.twitterCard"},
                        field: {
                            name: "seo.twitterCard",
                            widget: "#SimpleSelect",
                            label: "form.seoTwitterCardLabel",
                            placeholder: "form.seoTwitterCardPlaceholder",
                            widgetProps: {
                                options: twitterCardOptions,
                                className: "grow w-full",
                            },
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "seo.sitemapPriority", write: "seo.sitemapPriority"},
                        field: {
                            name: "seo.sitemapPriority",
                            widget: "#Input",
                            label: "form.seoSitemapPriorityLabel",
                            placeholder: "form.seoSitemapPriorityPlaceholder",
                            widgetProps: {
                                type: "number",
                                min: 0,
                                max: 1,
                                step: 0.1,
                            },
                        },
                    },
                ],
            },
            {
                render: "#Field",
                permissions: {read: "seo.metaDescription", write: "seo.metaDescription"},
                field: {
                    name: "seo.metaDescription",
                    widget: "#Textarea",
                    label: "form.seoMetaDescriptionLabel",
                    placeholder: "form.seoMetaDescriptionPlaceholder",
                    widgetProps: {
                        rows: 3,
                        className: "field-sizing-fixed max-h-32 min-h-16 overflow-y-auto",
                        maxLength: PRODUCT_META_DESCRIPTION_MAX,
                    },
                },
            },
            {
                render: "#Field",
                permissions: {read: "seo.openGraphDescription", write: "seo.openGraphDescription"},
                field: {
                    name: "seo.openGraphDescription",
                    widget: "#Textarea",
                    label: "form.seoOpenGraphDescriptionLabel",
                    placeholder: "form.seoOpenGraphDescriptionPlaceholder",
                    widgetProps: {
                        rows: 3,
                        className: "field-sizing-fixed max-h-32 min-h-16 overflow-y-auto",
                        maxLength: PRODUCT_META_DESCRIPTION_MAX,
                    },
                },
            },
            {
                render: "#Field",
                permissions: {read: "seo.metaKeywords", write: "seo.metaKeywords"},
                field: {
                    name: "seo.metaKeywords",
                    widget: "#StringArrayInput",
                    label: "form.seoMetaKeywordsLabel",
                    placeholder: "form.seoMetaKeywordsPlaceholder",
                    widgetProps: {
                        removeTooltipKey: "form.removeKeyword",
                        maxLength: PRODUCT_TITLE_MAX,
                    },
                },
            },
            {
                render: "#FormGrid",
                props: {columns: 3},
                children: [
                    {
                        render: "#Field",
                        permissions: {read: "seo.sitemapInclude", write: "seo.sitemapInclude"},
                        field: {
                            name: "seo.sitemapInclude",
                            widget: "#Switch",
                            label: "form.seoSitemapIncludeLabel",
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "seo.noIndex", write: "seo.noIndex"},
                        field: {
                            name: "seo.noIndex",
                            widget: "#Switch",
                            label: "form.seoNoIndexLabel",
                        },
                    },
                ],
            },
        ],
    },

    // ── Visibility ─────────────────────────────────────────────
    {
        render: "#TitleWithCollapse",
        props: {title: "form.visibilitySectionTitle"},
        permissions: {readAny: ["publishedAt", "availableForSale", "featured"], writeAny: ["publishedAt", "availableForSale", "featured"]},
        children: [
            {
                render: "#FormGrid",
                props: {columns: 3},
                children: [
                    {
                        render: "#Field",
                        permissions: {read: "publishedAt", write: "publishedAt"},
                        field: {
                            name: "publishedAt",
                            widget: "#DateInput",
                            label: "form.publishedAtLabel",
                            placeholder: "form.publishedAtPlaceholder",
                            widgetProps: {valueFormat: "YYYY-MM-DD HH:mm"},
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "featured", write: "featured"},
                        field: {
                            name: "featured",
                            widget: "#Switch",
                            label: "form.featuredLabel",
                        },
                    },
                    {
                        render: "#Field",
                        permissions: {read: "availableForSale", write: "availableForSale"},
                        field: {
                            name: "availableForSale",
                            widget: "#Switch",
                            label: "form.availableForSaleLabel",
                        },
                    },
                ],
            },
        ],
    },

];

export const productCreateFormView: ViewConfig = {
    model: "products",
    viewType: "form",
    viewMode: "create",
    accessModel: "products",
    apiUrl: "/api/eCommerce/product",
    method: "PUT",
    nodes: productCreteFormNodes,
};

export const productEditFormView: ViewConfig = {
    model: "products",
    viewType: "form",
    viewMode: "edit",
    accessModel: "products",
    apiUrl: "/api/eCommerce/product",
    method: "PATCH",
    nodes: productEditFormNodes,
};

export const productViews: ViewConfig[] = [productSheetView, productCreateFormView, productEditFormView];
