import { ORDER_STATUS } from "./constants";

/*
|--------------------------------------------------------------------------
| Order Number
|--------------------------------------------------------------------------
*/

/**
 * Generate a unique order number.
 * Example: TP-20260714-ABC12345
 */
export const generateOrderNumber = () => {

    const date = new Date();

    const datePart =
        date.getFullYear().toString() +
        String(date.getMonth() + 1).padStart(2, "0") +
        String(date.getDate()).padStart(2, "0");

    const randomPart =
        Math.random()
            .toString(36)
            .substring(2, 10)
            .toUpperCase();

    return `TP-${datePart}-${randomPart}`;

};

/*
|--------------------------------------------------------------------------
| Order Totals
|--------------------------------------------------------------------------
*/

export const calculateOrderSubtotal = (
    items = []
) => {

    return items.reduce(

        (total, item) =>

            total +

            (Number(item.price || 0) *

                Number(item.quantity || 0)),

        0

    );

};

export const calculateOrderTotal = ({

    subtotal = 0,

    shipping = 0,

    tax = 0,

    discount = 0

}) => {

    return (

        subtotal +

        shipping +

        tax -

        discount

    );

};

/*
|--------------------------------------------------------------------------
| Order Status
|--------------------------------------------------------------------------
*/

export const isCompleted = (status) =>

    status === ORDER_STATUS.DELIVERED;

export const isCancelled = (status) =>

    status === ORDER_STATUS.CANCELLED;

export const isPending = (status) =>

    status === ORDER_STATUS.PENDING;

export const isProcessing = (status) =>

    [
        ORDER_STATUS.CONFIRMED,
        ORDER_STATUS.PROCESSING,
        ORDER_STATUS.PACKED,
        ORDER_STATUS.SHIPPED,
        ORDER_STATUS.OUT_FOR_DELIVERY
    ].includes(status);

/*
|--------------------------------------------------------------------------
| Status Transition Validation
|--------------------------------------------------------------------------
*/

const STATUS_FLOW = {

    [ORDER_STATUS.PENDING]: [
        ORDER_STATUS.CONFIRMED,
        ORDER_STATUS.CANCELLED
    ],

    [ORDER_STATUS.CONFIRMED]: [
        ORDER_STATUS.PROCESSING,
        ORDER_STATUS.CANCELLED
    ],

    [ORDER_STATUS.PROCESSING]: [
        ORDER_STATUS.PACKED,
        ORDER_STATUS.CANCELLED
    ],

    [ORDER_STATUS.PACKED]: [
        ORDER_STATUS.SHIPPED
    ],

    [ORDER_STATUS.SHIPPED]: [
        ORDER_STATUS.OUT_FOR_DELIVERY
    ],

    [ORDER_STATUS.OUT_FOR_DELIVERY]: [
        ORDER_STATUS.DELIVERED
    ],

    [ORDER_STATUS.DELIVERED]: [
        ORDER_STATUS.RETURNED
    ],

    [ORDER_STATUS.CANCELLED]: [],

    [ORDER_STATUS.RETURNED]: []

};

export const canTransitionTo = (

    currentStatus,

    nextStatus

) => {

    return (

        STATUS_FLOW[currentStatus] || []

    ).includes(nextStatus);

};

/*
|--------------------------------------------------------------------------
| Estimated Delivery
|--------------------------------------------------------------------------
*/

export const estimateDeliveryDate = (

    orderDate,

    deliveryDays = 2

) => {

    const date = new Date(orderDate);

    date.setDate(

        date.getDate() +

        deliveryDays

    );

    return date;

};

/*
|--------------------------------------------------------------------------
| Split Orders By Retailer
|--------------------------------------------------------------------------
*/

export const splitOrdersByRetailer = (

    items = []

) => {

    return items.reduce(

        (groups, item) => {

            const retailerId = item.retailerId;

            if (!groups[retailerId]) {

                groups[retailerId] = [];

            }

            groups[retailerId].push(item);

            return groups;

        },

        {}

    );

};

/*
|--------------------------------------------------------------------------
| Order Summary
|--------------------------------------------------------------------------
*/

export const buildOrderSummary = (

    order

) => {

    const subtotal =

        calculateOrderSubtotal(

            order.items

        );

    const total =

        calculateOrderTotal({

            subtotal,

            shipping:

                order.shipping || 0,

            tax:

                order.tax || 0,

            discount:

                order.discount || 0

        });

    return {

        orderNumber:

            order.orderNumber,

        subtotal,

        shipping:

            order.shipping || 0,

        tax:

            order.tax || 0,

        discount:

            order.discount || 0,

        total,

        totalItems:

            order.items.length,

        totalQuantity:

            order.items.reduce(

                (sum, item) =>

                    sum +

                    Number(item.quantity || 0),

                0

            )

    };

};

/*
|--------------------------------------------------------------------------
| Track Progress
|--------------------------------------------------------------------------
*/

export const getOrderProgress = (

    status

) => {

    const progress = {

        [ORDER_STATUS.PENDING]: 10,

        [ORDER_STATUS.CONFIRMED]: 25,

        [ORDER_STATUS.PROCESSING]: 40,

        [ORDER_STATUS.PACKED]: 60,

        [ORDER_STATUS.SHIPPED]: 75,

        [ORDER_STATUS.OUT_FOR_DELIVERY]: 90,

        [ORDER_STATUS.DELIVERED]: 100,

        [ORDER_STATUS.CANCELLED]: 0,

        [ORDER_STATUS.RETURNED]: 100

    };

    return progress[status] || 0;

};