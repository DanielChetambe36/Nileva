import { createSlice } from "@reduxjs/toolkit";

import {

    createPaymentSessionAction,
    loadPaymentSession,
    loadPaymentMethods,
    selectPaymentMethodAction,
    processPaymentAction,
    verifyPaymentAction,
    pollPaymentStatusAction,
    retryPaymentAction,
    cancelPaymentAction,
    fetchReceiptAction,
    fetchInvoiceAction,
    fetchPaymentHistoryAction,
    requestRefundAction

} from "./paymentActions";

const initialState = {

    /*
    ==========================================
    Payment Session
    ==========================================
    */

    paymentSession: null,

    selectedMethod: null,

    supportedMethods: [],

    /*
    ==========================================
    Transaction
    ==========================================
    */

    transaction: null,

    paymentStatus: "IDLE",

    paymentReference: null,

    providerReference: null,

    provider: null,

    /*
    ==========================================
    Documents
    ==========================================
    */

    invoice: null,

    receipt: null,

    /*
    ==========================================
    History
    ==========================================
    */

    paymentHistory: [],

    /*
    ==========================================
    Retry & Refund
    ==========================================
    */

    retryCount: 0,

    refundRequest: null,

    /*
    ==========================================
    Timeline
    ==========================================
    */

    timestamps: {

        initializedAt: null,

        processingAt: null,

        completedAt: null

    },

    /*
    ==========================================
    Loading
    ==========================================
    */

    loading: {

        session: false,

        methods: false,

        processing: false,

        verification: false,

        receipt: false,

        invoice: false,

        history: false,

        refund: false

    },

    /*
    ==========================================
    Errors
    ==========================================
    */

    error: {

        session: null,

        methods: null,

        processing: null,

        verification: null,

        receipt: null,

        invoice: null,

        history: null,

        refund: null

    }

};

const paymentSlice = createSlice({

    name: "payment",

    initialState,

    reducers: {

        resetPaymentState() {

            return initialState;

        },

        clearPaymentErrors(state) {

            Object.keys(state.error).forEach(key => {

                state.error[key] = null;

            });

        },

        setPaymentStatus(state, action) {

            state.paymentStatus = action.payload;

        }

    },

    extraReducers: (builder) => {

        builder

        /*
        ==========================================
        Session
        ==========================================
        */

        .addCase(createPaymentSessionAction.pending, (state) => {

            state.loading.session = true;

        })

        .addCase(createPaymentSessionAction.fulfilled, (state, action) => {

            state.loading.session = false;

            state.paymentSession = action.payload;

            state.paymentStatus = "INITIALIZED";

            state.timestamps.initializedAt =
                new Date().toISOString();

        })

        .addCase(createPaymentSessionAction.rejected, (state, action) => {

            state.loading.session = false;

            state.error.session = action.payload;

        })

        .addCase(loadPaymentSession.fulfilled, (state, action) => {

            state.paymentSession = action.payload;

        })

        /*
        ==========================================
        Payment Methods
        ==========================================
        */

        .addCase(loadPaymentMethods.fulfilled, (state, action) => {

            state.supportedMethods = action.payload;

        })

        .addCase(selectPaymentMethodAction.fulfilled, (state, action) => {

            state.selectedMethod = action.payload;

        })

        /*
        ==========================================
        Process Payment
        ==========================================
        */

        .addCase(processPaymentAction.pending, (state) => {

            state.loading.processing = true;

            state.paymentStatus = "PROCESSING";

        })

        .addCase(processPaymentAction.fulfilled, (state, action) => {

            state.loading.processing = false;

            state.transaction = action.payload.transaction;

            state.paymentReference =
                action.payload.paymentReference;

            state.providerReference =
                action.payload.providerReference;

            state.provider =
                action.payload.provider;

            state.paymentStatus = "PENDING";

            state.timestamps.processingAt =
                new Date().toISOString();

        })

        .addCase(processPaymentAction.rejected, (state, action) => {

            state.loading.processing = false;

            state.paymentStatus = "FAILED";

            state.error.processing = action.payload;

        })

        /*
        ==========================================
        Verification
        ==========================================
        */

        .addCase(verifyPaymentAction.fulfilled, (state, action) => {

            state.transaction = action.payload.transaction;

            state.paymentStatus = action.payload.status;

            if (action.payload.status === "SUCCESS") {

                state.timestamps.completedAt =
                    new Date().toISOString();

            }

        })

        .addCase(pollPaymentStatusAction.fulfilled, (state, action) => {

            state.paymentStatus = action.payload.status;

        })

        /*
        ==========================================
        Retry / Cancel
        ==========================================
        */

        .addCase(retryPaymentAction.fulfilled, (state) => {

            state.retryCount++;

            state.paymentStatus = "PROCESSING";

        })

        .addCase(cancelPaymentAction.fulfilled, (state) => {

            state.paymentStatus = "CANCELLED";

        })

        /*
        ==========================================
        Documents
        ==========================================
        */

        .addCase(fetchReceiptAction.fulfilled, (state, action) => {

            state.receipt = action.payload;

        })

        .addCase(fetchInvoiceAction.fulfilled, (state, action) => {

            state.invoice = action.payload;

        })

        /*
        ==========================================
        History
        ==========================================
        */

        .addCase(fetchPaymentHistoryAction.fulfilled, (state, action) => {

            state.paymentHistory = action.payload;

        })

        /*
        ==========================================
        Refund
        ==========================================
        */

        .addCase(requestRefundAction.fulfilled, (state, action) => {

            state.refundRequest = action.payload;

            state.paymentStatus = "REFUNDED";

        });

    }

});

export const {

    resetPaymentState,
    clearPaymentErrors,
    setPaymentStatus

} = paymentSlice.actions;

export default paymentSlice.reducer;