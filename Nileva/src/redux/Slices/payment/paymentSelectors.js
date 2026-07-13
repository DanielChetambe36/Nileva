import { createSelector } from "@reduxjs/toolkit";

/*
|--------------------------------------------------------------------------
| Base Selector
|--------------------------------------------------------------------------
*/

const selectPaymentState = (state) => state.payment;

/*
|--------------------------------------------------------------------------
| Payment Session
|--------------------------------------------------------------------------
*/

export const selectPaymentSession = (state) =>
    selectPaymentState(state).paymentSession;

export const selectPaymentStatus = (state) =>
    selectPaymentState(state).paymentStatus;

export const selectSelectedPaymentMethod = (state) =>
    selectPaymentState(state).selectedMethod;

export const selectSupportedPaymentMethods = (state) =>
    selectPaymentState(state).supportedMethods;

/*
|--------------------------------------------------------------------------
| Transaction
|--------------------------------------------------------------------------
*/

export const selectTransaction = (state) =>
    selectPaymentState(state).transaction;

export const selectPaymentReference = (state) =>
    selectPaymentState(state).paymentReference;

export const selectProviderReference = (state) =>
    selectPaymentState(state).providerReference;

export const selectPaymentProvider = (state) =>
    selectPaymentState(state).provider;

/*
|--------------------------------------------------------------------------
| Documents
|--------------------------------------------------------------------------
*/

export const selectReceipt = (state) =>
    selectPaymentState(state).receipt;

export const selectInvoice = (state) =>
    selectPaymentState(state).invoice;

/*
|--------------------------------------------------------------------------
| History
|--------------------------------------------------------------------------
*/

export const selectPaymentHistory = (state) =>
    selectPaymentState(state).paymentHistory;

/*
|--------------------------------------------------------------------------
| Refund
|--------------------------------------------------------------------------
*/

export const selectRefundRequest = (state) =>
    selectPaymentState(state).refundRequest;

/*
|--------------------------------------------------------------------------
| Retry
|--------------------------------------------------------------------------
*/

export const selectRetryCount = (state) =>
    selectPaymentState(state).retryCount;

/*
|--------------------------------------------------------------------------
| Timeline
|--------------------------------------------------------------------------
*/

export const selectPaymentTimeline = (state) =>
    selectPaymentState(state).timestamps;

/*
|--------------------------------------------------------------------------
| Loading
|--------------------------------------------------------------------------
*/

export const selectPaymentLoading = (state) =>
    selectPaymentState(state).loading;

/*
|--------------------------------------------------------------------------
| Errors
|--------------------------------------------------------------------------
*/

export const selectPaymentErrors = (state) =>
    selectPaymentState(state).error;

/*
|--------------------------------------------------------------------------
| Memoized Selectors
|--------------------------------------------------------------------------
*/

/**
 * Can Retry Payment?
 */
export const selectCanRetryPayment = createSelector(
    [
        selectPaymentStatus,
        selectRetryCount
    ],
    (status, retries) =>
        status === "FAILED" &&
        retries < 3
);

/**
 * Payment Pending?
 */
export const selectIsPaymentPending = createSelector(
    [selectPaymentStatus],
    (status) =>
        status === "PENDING" ||
        status === "PROCESSING"
);

/**
 * Payment Successful?
 */
export const selectIsPaymentSuccessful = createSelector(
    [selectPaymentStatus],
    (status) =>
        status === "SUCCESS"
);

/**
 * Payment Failed?
 */
export const selectIsPaymentFailed = createSelector(
    [selectPaymentStatus],
    (status) =>
        status === "FAILED"
);

/**
 * Payment Cancelled?
 */
export const selectIsPaymentCancelled = createSelector(
    [selectPaymentStatus],
    (status) =>
        status === "CANCELLED"
);

/**
 * Payment Refunded?
 */
export const selectIsPaymentRefunded = createSelector(
    [selectPaymentStatus],
    (status) =>
        status === "REFUNDED"
);

/**
 * Total Number of Payments
 */
export const selectPaymentCount = createSelector(
    [selectPaymentHistory],
    (history) => history.length
);

/**
 * Total Amount Paid
 */
export const selectTotalAmountPaid = createSelector(
    [selectPaymentHistory],
    (history) =>
        history.reduce(
            (sum, payment) => sum + payment.amount,
            0
        )
);

/**
 * Payment Summary
 */
export const selectPaymentSummary = createSelector(
    [
        selectPaymentStatus,
        selectPaymentProvider,
        selectPaymentReference,
        selectReceipt
    ],
    (
        status,
        provider,
        reference,
        receipt
    ) => ({

        status,

        provider,

        paymentReference: reference,

        receiptAvailable: !!receipt

    })
);