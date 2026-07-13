import { createSelector } from "@reduxjs/toolkit";

/*
|--------------------------------------------------------------------------
| Base Selector
|--------------------------------------------------------------------------
*/

const selectOrderState = (state) => state.order;

/*
|--------------------------------------------------------------------------
| Orders
|--------------------------------------------------------------------------
*/

export const selectActiveOrders = (state) =>
    selectOrderState(state).activeOrders;

export const selectOrderHistory = (state) =>
    selectOrderState(state).orderHistory;

export const selectSelectedOrder = (state) =>
    selectOrderState(state).selectedOrder;

export const selectOrderStatus = (state) =>
    selectOrderState(state).orderStatus;

/*
|--------------------------------------------------------------------------
| Fulfillment
|--------------------------------------------------------------------------
*/

export const selectFulfillmentGroups = (state) =>
    selectOrderState(state).fulfillmentGroups;

export const selectShipments = (state) =>
    selectOrderState(state).shipments;

export const selectCourier = (state) =>
    selectOrderState(state).courier;

/*
|--------------------------------------------------------------------------
| Tracking
|--------------------------------------------------------------------------
*/

export const selectTracking = (state) =>
    selectOrderState(state).tracking;

export const selectTimeline = (state) =>
    selectOrderState(state).timeline;

export const selectLiveTracking = (state) =>
    selectOrderState(state).liveTracking;

export const selectOrderEvents = (state) =>
    selectOrderState(state).events;

/*
|--------------------------------------------------------------------------
| Customer Actions
|--------------------------------------------------------------------------
*/

export const selectReturnRequest = (state) =>
    selectOrderState(state).returnRequest;

export const selectReview = (state) =>
    selectOrderState(state).review;

export const selectReorderResult = (state) =>
    selectOrderState(state).reorderResult;

/*
|--------------------------------------------------------------------------
| Documents
|--------------------------------------------------------------------------
*/

export const selectInvoice = (state) =>
    selectOrderState(state).invoice;

/*
|--------------------------------------------------------------------------
| Loading & Errors
|--------------------------------------------------------------------------
*/

export const selectOrderLoading = (state) =>
    selectOrderState(state).loading;

export const selectOrderErrors = (state) =>
    selectOrderState(state).error;

/*
|--------------------------------------------------------------------------
| Memoized Selectors
|--------------------------------------------------------------------------
*/

/**
 * Active Order Count
 */
export const selectActiveOrderCount = createSelector(
    [selectActiveOrders],
    (orders) => orders.length
);

/**
 * Completed Orders
 */
export const selectCompletedOrders = createSelector(
    [selectOrderHistory],
    (history) =>
        history.filter(
            (order) => order.status === "COMPLETED"
        )
);

/**
 * Completed Order Count
 */
export const selectCompletedOrderCount = createSelector(
    [selectCompletedOrders],
    (orders) => orders.length
);

/**
 * Pending Orders
 */
export const selectPendingOrders = createSelector(
    [selectActiveOrders],
    (orders) =>
        orders.filter((order) =>
            [
                "CREATED",
                "CONFIRMED",
                "PROCESSING",
                "PACKING",
                "READY_FOR_PICKUP",
                "OUT_FOR_DELIVERY"
            ].includes(order.status)
        )
);

/**
 * Pending Order Count
 */
export const selectPendingOrderCount = createSelector(
    [selectPendingOrders],
    (orders) => orders.length
);

/**
 * Orders By Status
 */
export const selectOrdersByStatus = (status) =>
    createSelector(
        [selectActiveOrders],
        (orders) =>
            orders.filter(
                (order) => order.status === status
            )
    );

/**
 * Fulfillment Progress
 */
export const selectFulfillmentProgress = createSelector(
    [selectFulfillmentGroups],
    (groups) => {

        if (!groups.length) {

            return 0;

        }

        const completed = groups.filter(
            (group) =>
                group.status === "DELIVERED"
        ).length;

        return Math.round(
            (completed / groups.length) * 100
        );

    }
);

/**
 * Current Tracking Location
 */
export const selectCurrentTrackingLocation =
createSelector(
    [selectTracking],
    (tracking) =>
        tracking?.currentLocation ?? null
);

/**
 * Can Cancel Order?
 */
export const selectCanCancelOrder =
createSelector(
    [selectOrderStatus],
    (status) =>
        [
            "CREATED",
            "CONFIRMED"
        ].includes(status)
);

/**
 * Can Request Return?
 */
export const selectCanRequestReturn =
createSelector(
    [selectOrderStatus],
    (status) =>
        status === "DELIVERED"
);

/**
 * Order Summary
 */
export const selectOrderSummary =
createSelector(
    [
        selectSelectedOrder,
        selectOrderStatus,
        selectFulfillmentProgress,
        selectCourier
    ],
    (
        order,
        status,
        progress,
        courier
    ) => ({

        orderId: order?.id,

        orderNumber: order?.orderNumber,

        total: order?.total,

        status,

        fulfillmentProgress: progress,

        courier

    })
);