import apiClient from "../../../services/apiClient";

/*
|--------------------------------------------------------------------------
| Payment Session
|--------------------------------------------------------------------------
*/

/**
 * Creates a new payment session after checkout.
 */
export const createPaymentSession = (checkoutSessionId) =>
    apiClient.post("/payments/session", {
        checkoutSessionId
    });

/**
 * Gets an existing payment session.
 */
export const getPaymentSession = (paymentSessionId) =>
    apiClient.get(`/payments/session/${paymentSessionId}`);

/*
|--------------------------------------------------------------------------
| Payment Methods
|--------------------------------------------------------------------------
*/

export const getPaymentMethods = () =>
    apiClient.get("/payments/providers");

export const selectPaymentMethod = (
    paymentSessionId,
    paymentMethod
) =>
    apiClient.post("/payments/select-method", {
        paymentSessionId,
        paymentMethod
    });

/*
|--------------------------------------------------------------------------
| Payment Processing
|--------------------------------------------------------------------------
*/

export const processPayment = (payload) =>
    apiClient.post("/payments/process", payload);

export const verifyPayment = (paymentId) =>
    apiClient.get(`/payments/${paymentId}/verify`);

export const cancelPayment = (paymentId) =>
    apiClient.post(`/payments/${paymentId}/cancel`);

export const retryPayment = (paymentId) =>
    apiClient.post(`/payments/${paymentId}/retry`);

/*
|--------------------------------------------------------------------------
| Receipts & Invoices
|--------------------------------------------------------------------------
*/

export const getReceipt = (paymentId) =>
    apiClient.get(`/payments/receipt/${paymentId}`);

export const getInvoice = (paymentId) =>
    apiClient.get(`/payments/invoice/${paymentId}`);

/*
|--------------------------------------------------------------------------
| Payment History
|--------------------------------------------------------------------------
*/

export const getPaymentHistory = () =>
    apiClient.get("/payments/history");

/*
|--------------------------------------------------------------------------
| Refunds
|--------------------------------------------------------------------------
*/

export const requestRefund = (
    paymentId,
    reason
) =>
    apiClient.post("/payments/refund", {
        paymentId,
        reason
    });