import {beforeEach, describe, expect, it, vi} from "vitest";
import {ObjectId} from "mongodb";

const dispatch = vi.fn(async (_email: Record<string, unknown>) => undefined);
vi.mock("@eCommerceModule/utilities/emails/dispatchProductOrderClientEmail", () => ({
    dispatchProductOrderClientEmail: (email: Record<string, unknown>) => dispatch(email),
}));
vi.mock("@coreModule/domain/notifications/notificationEventBus", () => ({emitNotificationEvent: vi.fn()}));
const sellerAccount = {holder: "Shop sh.p.k.", iban: "AL47212110090000000235698741", bic: "BKTRALTR", bankName: "BKT"};
const findCompany = vi.fn(async (_id: unknown, _options: unknown, _populate: unknown, select: string) =>
    (select.includes("bankAccount") ? {name: "Shop", bankAccount: sellerAccount} : {name: "Shop"}));
vi.mock("@coreModule/database/schemas/company/company.service", () => ({
    companyService: {findById: (id: unknown, options: unknown, populate: unknown, select: string) => findCompany(id, options, populate, select)},
}));
const customerId = new ObjectId();
/** Users who turned the asked code off, by code (D117). */
const mutedBy: Record<string, string[]> = {};
vi.mock("@coreModule/database/schemas/user/user.service", () => ({
    userService: {
        findById: vi.fn(async () => ({_id: customerId, username: "login@example.com", name: "Ada", surname: "Lovelace"})),
        findUsersMutingNotification: vi.fn(async (ids: ObjectId[], _company: ObjectId, code: string) =>
            new Set(ids.map(String).filter((id) => (mutedBy[code] ?? []).includes(id)))),
    },
}));
const adminA = new ObjectId().toString();
const adminB = new ObjectId().toString();
vi.mock("@eCommerceModule/utilities/services/companyStaffRecipients", () => ({
    findCompanyAdminReceiverIds: vi.fn(async () => [adminA, adminB]),
    findCompanyAdminEmailRecipients: vi.fn(async () => [
        {userId: adminA, email: "a@shop.example", fullName: "Admin A"},
        {userId: adminB, email: "b@shop.example", fullName: "Admin B"},
    ]),
}));

import {notifyMerchantsNewOrder, notifyProductOrderCustomer} from "@eCommerceModule/utilities/services/productOrderNotify";
import {NotificationEventCodes} from "@eCommerceModule/domain/notifications/notificationEventCodes";

const order = (email?: string) => ({
    _id: new ObjectId(), orderNumber: "ORD-1", email, customer: customerId, grandTotal: 12.5, currencyCode: "EUR",
}) as any;

describe("order email recipient (N-08)", () => {
    beforeEach(() => {
        dispatch.mockClear();
    });

    it("writes to the contact email given at checkout, named after the account", async () => {
        await notifyProductOrderCustomer(NotificationEventCodes.PRODUCT_ORDER_PLACED, {
            companyId: new ObjectId(), languageCode: "en-US", order: order("contact@example.com"),
        });
        expect(dispatch.mock.calls[0][0]).toMatchObject({
            email: "contact@example.com", fullName: "Ada Lovelace", userId: customerId.toString(),
        });
    });

    it("falls back to the account login when the order has no contact email", async () => {
        await notifyProductOrderCustomer(NotificationEventCodes.PRODUCT_ORDER_PLACED, {
            companyId: new ObjectId(), languageCode: "en-US", order: order(),
        });
        expect(dispatch.mock.calls[0][0]).toMatchObject({email: "login@example.com"});
    });
});

// D190: the order email tells a bank-transfer buyer where to pay: the account of the order's own seller.
describe("order placed email for a bank transfer", () => {
    beforeEach(() => {
        dispatch.mockClear();
        findCompany.mockClear();
    });

    const placed = (seller: ObjectId, paymentMethod: string) => notifyProductOrderCustomer(NotificationEventCodes.PRODUCT_ORDER_PLACED, {
        companyId: seller, languageCode: "en-US",
        order: {...order("contact@example.com"), paymentMethod, paymentStatus: "unpaid", status: "pending"},
    });

    it("carries the seller's bank account, read from the order's own seller", async () => {
        const seller = new ObjectId();
        await placed(seller, "bank_transfer");
        expect(dispatch.mock.calls[0][0]).toMatchObject({kind: "placed", bankTransfer: sellerAccount, companyName: "Shop"});
        expect(findCompany.mock.calls.map(call => String(call[0]))).toEqual([seller.toString()]);
    });

    it("leaves it out for cash on delivery", async () => {
        await placed(new ObjectId(), "cod");
        expect(dispatch.mock.calls[0][0].bankTransfer).toBeUndefined();
    });
});

// TD-B301: a notification type switched off in Account settings → Notifications stops its email too, not only the
// in-app notice (D117).
describe("order emails follow the receiver's notification switches", () => {
    beforeEach(() => {
        dispatch.mockClear();
        for (const code of Object.keys(mutedBy)) delete mutedBy[code];
    });

    it("sends no email to a customer who turned that type off, and still sends the types left on", async () => {
        mutedBy[NotificationEventCodes.PRODUCT_ORDER_SHIPPED] = [customerId.toString()];
        await notifyProductOrderCustomer(NotificationEventCodes.PRODUCT_ORDER_SHIPPED, {
            companyId: new ObjectId(), languageCode: "en-US", order: order("contact@example.com"),
        });
        expect(dispatch).not.toHaveBeenCalled();

        await notifyProductOrderCustomer(NotificationEventCodes.PRODUCT_ORDER_DELIVERED, {
            companyId: new ObjectId(), languageCode: "en-US", order: order("contact@example.com"),
        });
        expect(dispatch.mock.calls[0][0]).toMatchObject({kind: "delivered"});
    });

    it("still writes to a guest, who has no account to turn anything off", async () => {
        mutedBy[NotificationEventCodes.PRODUCT_ORDER_PLACED] = [customerId.toString()];
        await notifyProductOrderCustomer(NotificationEventCodes.PRODUCT_ORDER_PLACED, {
            companyId: new ObjectId(), languageCode: "en-US", order: {...order("guest@example.com"), customer: undefined},
        });
        expect(dispatch.mock.calls[0][0]).toMatchObject({email: "guest@example.com", userId: undefined});
    });

    it("leaves out the admins who turned off new-order alerts", async () => {
        mutedBy[NotificationEventCodes.PRODUCT_ORDER_NEW_MERCHANT] = [adminA];
        await notifyMerchantsNewOrder({companyId: new ObjectId(), languageCode: "en-US", orderId: new ObjectId().toString(), orderNumber: "ORD-2"});
        expect(dispatch.mock.calls.map((call) => call[0].email)).toEqual(["b@shop.example"]);
    });
});
