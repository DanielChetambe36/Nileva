import { createSlice } from "@reduxjs/toolkit";

import {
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

        .addCase(loadOrdersAction.fulfilled, (state, action) => {

            state.activeOrders = action.payload;

        })

        .addCase(loadOrderAction.fulfilled, (state, action) => {

            state.selectedOrder = action.payload;

            state.orderStatus = action.payload.status;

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

        })

        .addCase(cancelOrderAction.fulfilled, (state) => {

            state.orderStatus = "CANCELLED";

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