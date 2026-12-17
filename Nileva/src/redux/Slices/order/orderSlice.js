import { createSlice } from "@reduxjs/toolkit";

import {
    createOrderAction,
    estimateOrderAction,
    validateOrderAction,
    loadOrdersAction,
    loadOrderAction,
    loadOrderHistoryAction,
    loadTrackingAction,
    loadTimelineAction,
    loadLiveTrackingAction,
    loadFulfillmentGroupsAction,
    assignCourierAction,
    updateFulfillmentStatusAction,
    confirmDeliveryAction,
    cancelOrderAction,
    requestReturnAction,
    fetchInvoiceAction,
    submitReviewAction,
    reorderItemsAction,
    loadShipmentDetailsAction,
    loadOrderEventsAction
} from "./orderActions";

const initialState = {

    /*
    ==========================================
    Orders
    ==========================================
    */
    /*
    ==========================================
    Checkout
    ==========================================
    */

    checkout: {

    validation: null,

    estimate: null,

    createdOrder: null

    },

    activeOrders: [],

    orderHistory: [],

    selectedOrder: null,

    /*
    ==========================================
    Fulfillment
    ==========================================
    */

    fulfillmentGroups: [],

    shipments: [],

    courier: null,

    /*
    ==========================================
    Tracking
    ==========================================
    */

    tracking: null,

    timeline: [],

    liveTracking: null,

    events: [],

    /*
    ==========================================
    Customer Actions
    ==========================================
    */

    returnRequest: null,

    review: null,

    reorderResult: null,

    /*
    ==========================================
    Documents
    ==========================================
    */

    invoice: null,

    /*
    ==========================================
    Status
    ==========================================
    */

    orderStatus: "IDLE",

        /*
        ==========================================
        Loading
        ==========================================
        */

     loading: {
        checkout: false,

        validation: false,

        estimation: false,

        orders: false,

        order: false,

        history: false,

        tracking: false,

        fulfillment: false,

        shipment: false,

        invoice: false

    },

    /*
    ==========================================
    Errors
    ==========================================
    */

    error: {
        checkout: null,

        validation: null,

        estimation: null,

        orders: null,

        order: null,

        history: null,

        tracking: null,

        fulfillment: null,

        shipment: null,

        invoice: null

    }

};

const orderSlice = createSlice({

    name: "order",

    initialState,

    reducers: {

        clearCheckout(state) {

                    state.checkout.validation = null;

                    state.checkout.estimate = null;

                    state.checkout.createdOrder = null;

                },

        clearSelectedOrder(state) {

            state.selectedOrder = null;

        },

        resetOrderState() {

            return initialState;

        },

        clearOrderErrors(state) {

            Object.keys(state.error).forEach(key => {

                state.error[key] = null;

            });

        },

        setOrderStatus(state, action) {

            state.orderStatus = action.payload;

        }

    },

    extraReducers: (builder) => {

        builder

        /*
        ==========================================
        Orders
        ==========================================
        */
        /*******************************************
         Checkout
        ********************************************/

        .addCase(createOrderAction.pending, (state) => {

            state.loading.checkout = true;

            state.error.checkout = null;

        })

        .addCase(createOrderAction.fulfilled, (state, action) => {

            state.loading.checkout = false;

            state.checkout.createdOrder = action.payload;

            state.selectedOrder = action.payload;

            state.orderStatus = action.payload.status;

        })

        .addCase(createOrderAction.rejected, (state, action) => {

            state.loading.checkout = false;

            state.error.checkout = action.payload;

        })

        .addCase(estimateOrderAction.pending, (state) => {

            state.loading.estimation = true;

        })

        .addCase(estimateOrderAction.fulfilled, (state, action) => {

            state.loading.estimation = false;

            state.checkout.estimate = action.payload;

        })

        .addCase(estimateOrderAction.rejected, (state, action) => {

            state.loading.estimation = false;

            state.error.estimation = action.payload;

        })

        .addCase(validateOrderAction.pending, (state) => {

            
             state.loading.orders = true;

             state.error.orders = null;

        })

        .addCase(validateOrderAction.fulfilled, (state, action) => {

            state.loading.validation = false;

            state.checkout.validation = action.payload;

        })

        .addCase(validateOrderAction.rejected, (state, action) => {

            state.loading.validation = false;

            state.error.validation = action.payload;

        })

        .addCase(loadOrdersAction.pending, (state) => {

                state.loading.orders = true;

                state.error.orders = null;

         })

        .addCase(loadOrdersAction.fulfilled, (state, action) => {

            state.loading.orders = false;

            state.activeOrders = action.payload;

        })

        .addCase(loadOrderAction.fulfilled, (state, action) => {

            state.selectedOrder = action.payload;

            state.orderStatus = action.payload.status;

        })

        .addCase(loadOrdersAction.rejected, (state, action) => {

            state.loading.orders = false;

            state.error.orders = action.payload;

        })

        .addCase(loadOrderHistoryAction.fulfilled, (state, action) => {

            state.orderHistory = action.payload;

        })

        /*
        ==========================================
        Tracking
        ==========================================
        */

        .addCase(loadTrackingAction.fulfilled, (state, action) => {

            state.tracking = action.payload;

        })

        .addCase(loadTimelineAction.fulfilled, (state, action) => {

            state.timeline = action.payload;

        })

        .addCase(loadLiveTrackingAction.fulfilled, (state, action) => {

            state.liveTracking = action.payload;

        })

        /*
        ==========================================
        Fulfillment
        ==========================================
        */

        .addCase(loadFulfillmentGroupsAction.fulfilled, (state, action) => {

            state.fulfillmentGroups = action.payload;

        })

        .addCase(assignCourierAction.fulfilled, (state, action) => {

            state.courier = action.payload;

        })

        .addCase(updateFulfillmentStatusAction.fulfilled, (state, action) => {

            state.fulfillmentGroups =
                state.fulfillmentGroups.map(group =>

                    group.id === action.payload.id

                        ? action.payload

                        : group

                );

        })

        /*
        ==========================================
        Customer Actions
        ==========================================
        */

        .addCase(confirmDeliveryAction.fulfilled, (state) => {

             state.orderStatus = "COMPLETED";

            if (state.selectedOrder) {

                state.selectedOrder.status = "COMPLETED";

            }

        })

        .addCase(cancelOrderAction.fulfilled, (state) => {

             state.orderStatus = "CANCELLED";

            if (state.selectedOrder) {

                state.selectedOrder.status = "CANCELLED";

            }

        })

        .addCase(requestReturnAction.fulfilled, (state, action) => {

            state.returnRequest = action.payload;

        })

        .addCase(submitReviewAction.fulfilled, (state, action) => {

            state.review = action.payload;

        })

        .addCase(reorderItemsAction.fulfilled, (state, action) => {

            state.reorderResult = action.payload;

        })

        /*
        ==========================================
        Shipments
        ==========================================
        */

        .addCase(loadShipmentDetailsAction.fulfilled, (state, action) => {

            state.shipments = action.payload;

        })

        /*
        ==========================================
        Events
        ==========================================
        */

        .addCase(loadOrderEventsAction.fulfilled, (state, action) => {

            state.events = action.payload;

        })

        /*
        ==========================================
        Invoice
        ==========================================
        */

        .addCase(fetchInvoiceAction.fulfilled, (state, action) => {

            state.invoice = action.payload;

        });

    }

});

export const {

    resetOrderState,

    clearOrderErrors,

    setOrderStatus

} = orderSlice.actions;

export default orderSlice.reducer;