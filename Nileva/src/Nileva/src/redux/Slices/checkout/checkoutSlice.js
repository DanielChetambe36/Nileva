import { createSlice } from "@reduxjs/toolkit";

import {

    initializeCheckoutAction,

    loadAddresses,

    addAddressAction,

    updateAddressAction,

    deleteAddressAction,

    selectAddressAction,

    loadDeliveryOptions,

    selectDeliveryAction,

    applyCouponAction,

    removeCouponAction,

    updateBillingAction,

    validateInventoryAction,

    validateCheckoutAction,

    reserveInventoryAction,

    recalculateCheckoutAction,

    submitCheckoutAction

} from "./checkoutActions";

const initialState = {

    /*
    ==========================================
    Checkout Session
    ==========================================
    */

    checkoutSessionId: null,

    currentStep: "ADDRESS",

    completedSteps: [],

    /*
    ==========================================
    Customer
    ==========================================
    */

    addresses: [],

    selectedAddress: null,

    billingInfo: {

        firstName: "",

        lastName: "",

        phone: "",

        email: ""

    },

    /*
    ==========================================
    Delivery
    ==========================================
    */

    deliveryOptions: {},

    selectedDelivery: {},

    /*
    ==========================================
    Coupon
    ==========================================
    */

    coupon: null,

    /*
    ==========================================
    Multi-Shop Checkout
    ==========================================
    */

    checkoutGroups: [],

    /*
    ==========================================
    Pricing
    ==========================================
    */

    pricing: {

        subtotal: 0,

        shipping: 0,

        tax: 0,

        discount: 0,

        grandTotal: 0

    },

    /*
    ==========================================
    Validation
    ==========================================
    */

    validation: {

        stockValid: true,

        addressValid: true,

        paymentValid: true

    },

    inventoryReserved: false,

    /*
    ==========================================
    Submission
    ==========================================
    */

    orderPreview: null,

    /*
    ==========================================
    UI State
    ==========================================
    */

    loading: {

        initialize: false,

        addresses: false,

        delivery: false,

        billing: false,

        validation: false,

        submit: false

    },

    error: {

        initialize: null,

        addresses: null,

        delivery: null,

        billing: null,

        validation: null,

        submit: null

    }

};

const checkoutSlice = createSlice({

    name: "checkout",

    initialState,

    reducers: {

        /*
        ==========================================
        Wizard Navigation
        ==========================================
        */

        setCurrentStep(state, action) {

            state.currentStep = action.payload;

        },

        completeStep(state, action) {

            if (!state.completedSteps.includes(action.payload)) {

                state.completedSteps.push(action.payload);

            }

        },

        resetCheckout() {

            return initialState;

        },

        clearCheckoutErrors(state) {

            Object.keys(state.error).forEach(key => {

                state.error[key] = null;

            });

        }

    },

    extraReducers: (builder) => {

        builder

        /*
        ==========================================
        Initialize Checkout
        ==========================================
        */

        .addCase(initializeCheckoutAction.pending, (state) => {

            state.loading.initialize = true;

        })

        .addCase(initializeCheckoutAction.fulfilled, (state, action) => {

            state.loading.initialize = false;

            state.checkoutSessionId =
                action.payload.checkoutSessionId;

            state.checkoutGroups =
                action.payload.checkoutGroups;

            state.pricing =
                action.payload.pricing;

        })

        .addCase(initializeCheckoutAction.rejected, (state, action) => {

            state.loading.initialize = false;

            state.error.initialize = action.payload;

        })

        /*
        ==========================================
        Addresses
        ==========================================
        */

        .addCase(loadAddresses.fulfilled, (state, action) => {

            state.addresses = action.payload;

        })

        .addCase(addAddressAction.fulfilled, (state, action) => {

            state.addresses.push(action.payload);

        })

        .addCase(updateAddressAction.fulfilled, (state, action) => {

            const index = state.addresses.findIndex(

                address => address.id === action.payload.id

            );

            if (index !== -1) {

                state.addresses[index] = action.payload;

            }

        })

        .addCase(deleteAddressAction.fulfilled, (state, action) => {

            state.addresses = state.addresses.filter(

                address => address.id !== action.payload

            );

        })

        .addCase(selectAddressAction.fulfilled, (state, action) => {

            state.selectedAddress = action.payload;

        })

        /*
        ==========================================
        Delivery
        ==========================================
        */

        .addCase(loadDeliveryOptions.fulfilled, (state, action) => {

            state.deliveryOptions = action.payload;

        })

        .addCase(selectDeliveryAction.fulfilled, (state, action) => {

            state.selectedDelivery = {

                ...state.selectedDelivery,

                [action.payload.shopId]: action.payload

            };

        })

        /*
        ==========================================
        Billing
        ==========================================
        */

        .addCase(updateBillingAction.fulfilled, (state, action) => {

            state.billingInfo = action.payload;

        })

        /*
        ==========================================
        Coupon
        ==========================================
        */

        .addCase(applyCouponAction.fulfilled, (state, action) => {

            state.coupon = action.payload.coupon;

            state.pricing = action.payload.pricing;

        })

        .addCase(removeCouponAction.fulfilled, (state) => {

            state.coupon = null;

        })

        /*
        ==========================================
        Validation
        ==========================================
        */

        .addCase(validateInventoryAction.fulfilled, (state, action) => {

            state.validation.stockValid = action.payload.valid;

        })

        .addCase(validateCheckoutAction.fulfilled, (state, action) => {

            state.validation = action.payload;

        })

        .addCase(reserveInventoryAction.fulfilled, (state) => {

            state.inventoryReserved = true;

        })

        /*
        ==========================================
        Pricing
        ==========================================
        */

        .addCase(recalculateCheckoutAction.fulfilled, (state, action) => {

            state.pricing = action.payload;

        })

        /*
        ==========================================
        Submit Checkout
        ==========================================
        */

        .addCase(submitCheckoutAction.pending, (state) => {

            state.loading.submit = true;

            state.error.submit = null;

        })

        .addCase(submitCheckoutAction.fulfilled, (state, action) => {

            state.loading.submit = false;

            state.orderPreview = action.payload;

            state.currentStep = "PAYMENT";

        })

        .addCase(submitCheckoutAction.rejected, (state, action) => {

            state.loading.submit = false;

            state.error.submit = action.payload;

        });

    }

});

export const {

    setCurrentStep,

    completeStep,

    resetCheckout,

    clearCheckoutErrors

} = checkoutSlice.actions;

export default checkoutSlice.reducer;