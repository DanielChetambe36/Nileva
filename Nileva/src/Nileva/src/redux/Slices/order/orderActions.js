import { createAsyncThunk } from "@reduxjs/toolkit";

import {
    getOrders,
    getOrderById,
    getOrderHistory,
    getOrderTracking,
    getOrderTimeline,
    getLiveTracking,
    getFulfillmentGroups,
    assignCourier,
    updateFulfillmentStatus,
    confirmDelivery,
    cancelOrder,
    requestReturn,
    getOrderInvoice,
    submitOrderReview,
    reorderItems,
    getShipmentDetails,
    getOrderEvents
} from "./orderAPI";

/*
|--------------------------------------------------------------------------
| Orders
|--------------------------------------------------------------------------
*/

export const loadOrdersAction =
createAsyncThunk(

    "order/loadOrders",

    async (_, { rejectWithValue }) => {

        try {

            return await getOrders();

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

export const loadOrderAction =
createAsyncThunk(

    "order/loadOrder",

    async (orderId, { rejectWithValue }) => {

        try {

            return await getOrderById(orderId);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

export const loadOrderHistoryAction =
createAsyncThunk(

    "order/loadHistory",

    async (_, { rejectWithValue }) => {

        try {

            return await getOrderHistory();

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Tracking
|--------------------------------------------------------------------------
*/

export const loadTrackingAction =
createAsyncThunk(

    "order/loadTracking",

    async (orderId, { rejectWithValue }) => {

        try {

            return await getOrderTracking(orderId);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

export const loadTimelineAction =
createAsyncThunk(

    "order/loadTimeline",

    async (orderId, { rejectWithValue }) => {

        try {

            return await getOrderTimeline(orderId);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

export const loadLiveTrackingAction =
createAsyncThunk(

    "order/loadLiveTracking",

    async (orderId, { rejectWithValue }) => {

        try {

            return await getLiveTracking(orderId);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Fulfillment
|--------------------------------------------------------------------------
*/

export const loadFulfillmentGroupsAction =
createAsyncThunk(

    "order/loadFulfillmentGroups",

    async (orderId, { rejectWithValue }) => {

        try {

            return await getFulfillmentGroups(orderId);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

export const assignCourierAction =
createAsyncThunk(

    "order/assignCourier",

    async (payload, { rejectWithValue }) => {

        try {

            return await assignCourier(
                payload.orderId,
                payload.courierId
            );

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

export const updateFulfillmentStatusAction =
createAsyncThunk(

    "order/updateFulfillment",

    async (payload, { rejectWithValue }) => {

        try {

            return await updateFulfillmentStatus(
                payload.orderId,
                payload.fulfillmentGroupId,
                payload.status
            );

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Customer Actions
|--------------------------------------------------------------------------
*/

export const confirmDeliveryAction =
createAsyncThunk(

    "order/confirmDelivery",

    async (orderId, { rejectWithValue }) => {

        try {

            return await confirmDelivery(orderId);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

export const cancelOrderAction =
createAsyncThunk(

    "order/cancel",

    async (payload, { rejectWithValue }) => {

        try {

            return await cancelOrder(
                payload.orderId,
                payload.reason
            );

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

export const requestReturnAction =
createAsyncThunk(

    "order/requestReturn",

    async (payload, { rejectWithValue }) => {

        try {

            return await requestReturn(
                payload.orderId,
                payload.reason
            );

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Documents
|--------------------------------------------------------------------------
*/

export const fetchInvoiceAction =
createAsyncThunk(

    "order/invoice",

    async (orderId, { rejectWithValue }) => {

        try {

            return await getOrderInvoice(orderId);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Reviews
|--------------------------------------------------------------------------
*/

export const submitReviewAction =
createAsyncThunk(

    "order/review",

    async (payload, { rejectWithValue }) => {

        try {

            return await submitOrderReview(
                payload.orderId,
                payload.review
            );

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Reorder
|--------------------------------------------------------------------------
*/

export const reorderItemsAction =
createAsyncThunk(

    "order/reorder",

    async (orderId, { rejectWithValue }) => {

        try {

            return await reorderItems(orderId);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Shipments
|--------------------------------------------------------------------------
*/

export const loadShipmentDetailsAction =
createAsyncThunk(

    "order/loadShipments",

    async (orderId, { rejectWithValue }) => {

        try {

            return await getShipmentDetails(orderId);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Events
|--------------------------------------------------------------------------
*/

export const loadOrderEventsAction =
createAsyncThunk(

    "order/loadEvents",

    async (orderId, { rejectWithValue }) => {

        try {

            return await getOrderEvents(orderId);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);