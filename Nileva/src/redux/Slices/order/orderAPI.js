import apiClient from "../../../services/apiClient";

/*
|--------------------------------------------------------------------------
| Orders
|--------------------------------------------------------------------------
*/

/**
 * Place a new order
 */
export const createOrder = (orderData) =>
    apiClient.post("/orders", orderData);

/**
 * Estimate order totals before placing order
 */
export const estimateOrder = (orderData) =>
    apiClient.post("/orders/estimate", orderData);

/**
 * Validate checkout before placing order
 */
export const validateOrder = (orderData) =>
    apiClient.post("/orders/validate", orderData);

/**

/**
 * Load all active orders
 */
export const getOrders = () =>
    apiClient.get("/orders");

/**
 * Load a specific order
 */
export const getOrderById = (orderId) =>
    apiClient.get(`/orders/${orderId}`);

/**
 * Load completed order history
 */
export const getOrderHistory = () =>
    apiClient.get("/orders/history");

/*
|--------------------------------------------------------------------------
| Tracking
|--------------------------------------------------------------------------
*/

export const getOrderTracking = (orderId) =>
    apiClient.get(`/orders/${orderId}/tracking`);

export const getOrderTimeline = (orderId) =>
    apiClient.get(`/orders/${orderId}/timeline`);

export const getLiveTracking = (orderId) =>
    apiClient.get(`/orders/${orderId}/tracking/live`);

/*
|--------------------------------------------------------------------------
| Fulfillment
|--------------------------------------------------------------------------
*/

export const getFulfillmentGroups = (orderId) =>
    apiClient.get(
        `/orders/${orderId}/fulfillment-groups`
    );

export const assignCourier = (
    orderId,
    courierId
) =>
    apiClient.post(
        `/orders/${orderId}/assign-courier`,
        {
            courierId
        }
    );

export const updateFulfillmentStatus = (
    orderId,
    fulfillmentGroupId,
    status
) =>
    apiClient.put(
        `/orders/${orderId}/fulfillment-groups/${fulfillmentGroupId}`,
        {
            status
        }
    );

/*
|--------------------------------------------------------------------------
| Customer Actions
|--------------------------------------------------------------------------
*/

export const confirmDelivery = (orderId) =>
    apiClient.post(
        `/orders/${orderId}/confirm`
    );

export const cancelOrder = (
    orderId,
    reason
) =>
    apiClient.post(
        `/orders/${orderId}/cancel`,
        {
            reason
        }
    );

export const requestReturn = (
    orderId,
    reason
) =>
    apiClient.post(
        `/orders/${orderId}/return`,
        {
            reason
        }
    );

/*
|--------------------------------------------------------------------------
| Documents
|--------------------------------------------------------------------------
*/

export const getOrderInvoice = (orderId) =>
    apiClient.get(
        `/orders/${orderId}/invoice`
    );

/*
|--------------------------------------------------------------------------
| Reviews
|--------------------------------------------------------------------------
*/

export const submitOrderReview = (
    orderId,
    review
) =>
    apiClient.post(
        `/orders/${orderId}/review`,
        review
    );