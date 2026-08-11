import { createSelector } from "@reduxjs/toolkit";

/*
|--------------------------------------------------------------------------
| Base Selector
|--------------------------------------------------------------------------
*/

const selectOrderState = (state) => state.order;

/*
|--------------------------------------------------------------------------
| Checkout
|--------------------------------------------------------------------------
*/

export const selectCheckout = (state) =>
    selectOrderState(state).checkout;

export const selectCheckoutValidation = (state) =>
    selectCheckout(state).validation;

export const selectCheckoutEstimate = (state) =>
    selectCheckout(state).estimate;

export const selectCreatedOrder = (state) =>
    selectCheckout(state).createdOrder;

/*
|--------------------------------------------------------------------------
| Orders
|--------------------------------------------------------------------------
*/

export const selectActiveOrders = (state) =>
    selectOrderState(state).activeOrders ?? [];
    

export const selectOrderHistory = (state) =>
    selectOrderState(state).orderHistory ?? [];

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
    selectOrderState(state).fulfillmentGroups ?? [];

export const selectShipments = (state) =>
    selectOrderState(state).shipments ?? [];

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
    selectOrderState(state).timeline ?? [];

export const selectLiveTracking = (state) =>
    selectOrderState(state).liveTracking;

export const selectOrderEvents = (state) =>
    selectOrderState(state).events ?? [];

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

/**
 * Dedicated Selectors
 */
export const selectOrdersLoading = (state) =>
    selectOrderLoading(state).orders;

export const selectCheckoutLoading = (state) =>
    selectOrderLoading(state).checkout;

export const selectValidationLoading = (state) =>
    selectOrderLoading(state).validation;

export const selectEstimateLoading = (state) =>
    selectOrderLoading(state).estimation;

export const selectTrackingLoading = (state) =>
    selectOrderLoading(state).tracking;

export const selectShipmentLoading = (state) =>
    selectOrderLoading(state).shipment;

/**
 * Error Selectors
 */
export const selectCheckoutError = (state) =>
    selectOrderErrors(state).checkout;

export const selectValidationError = (state) =>
    selectOrderErrors(state).validation;

export const selectEstimateError = (state) =>
    selectOrderErrors(state).estimation;

export const selectOrdersError = (state) =>
    selectOrderErrors(state).orders;

export const selectTrackingError = (state) =>
    selectOrderErrors(state).tracking;

/**
 * Checkout Selectors
 */

export const selectCheckoutTotal =
createSelector(

    [selectCheckoutEstimate],

    (estimate) =>

        estimate?.grandTotal ??

        estimate?.total ??

        0

);

export const selectCheckoutItemCount =
createSelector(

    [selectCheckoutEstimate],

    (estimate) =>

        estimate?.items?.reduce(

            (sum, item) =>

                sum + item.quantity,

            0

        ) ?? 0

);

export const selectActiveShipment =
createSelector(

    [selectShipments],

    (shipments) =>

        shipments.find(

            shipment =>

                shipment.status !== "DELIVERED"

        ) ?? null

);

export const selectLatestOrderEvent =
createSelector(

    [selectOrderEvents],

    (events) =>

        events.length

            ? events[events.length - 1]

            : null

);

export const selectDeliveredShipments =
createSelector(

    [selectShipments],

    (shipments) =>

        shipments.filter(

            shipment =>

                shipment.status === "DELIVERED"

        )

);

export const selectShipmentProgress =
createSelector(

    [selectShipments],

    (shipments) => {

        if (!shipments.length) {

            return 0;

        }

        const delivered = shipments.filter(

            shipment =>

                shipment.status === "DELIVERED"

        ).length;

        return Math.round(

            (delivered / shipments.length) * 100

        );

    }

);

export const selectTotalSpent =
createSelector(

    [selectOrderHistory],

    (orders) =>

        orders.reduce(

            (sum, order) =>

                sum + (order.total ?? 0),

            0

        )

);

export const selectAverageOrderValue =
createSelector(

    [selectOrderHistory],

    (orders) => {

        if (!orders.length) {

            return 0;

        }

        const total = orders.reduce(

            (sum, order) =>

                sum + (order.total ?? 0),

            0

        );

        return total / orders.length;

    }

);

export const selectOrdersAwaitingReview =
createSelector(

    [selectOrderHistory],

    (orders) =>

        orders.filter(

            order =>

                order.status === "COMPLETED"

                &&

                !order.reviewSubmitted

        )

);

export const selectIsMultiShopOrder =
createSelector(

    [selectSelectedOrder],

    (order) => {

        if (!order?.items) {

            return false;

        }

        const shops = new Set(

            order.items.map(

                item => item.shopId

            )

        );

        return shops.size > 1;

    }

);

