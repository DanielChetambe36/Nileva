import listenerMiddleware from "../middleware/listenerMiddleware";

import {
    createOrderAction,
    cancelOrderAction,
    loadOrdersAction
} from "../slices/order/orderActions";

import {
    clearCart
} from "../slices/cart/cartSlice";

import {
    enqueueToast
} from "../slices/notification/notificationSlice";

/*
|--------------------------------------------------------------------------
| Order Created
|--------------------------------------------------------------------------
*/

listenerMiddleware.startListening({

    actionCreator: createOrderAction.fulfilled,

    effect: async (action, { dispatch }) => {

        /*
        ==========================================
        Clear Cart
        ==========================================
        */

        dispatch(clearCart());

        /*
        ==========================================
        Reload Orders
        ==========================================
        */

        dispatch(loadOrdersAction());

        /*
        ==========================================
        Success Toast
        ==========================================
        */

        dispatch(

            enqueueToast({

                type: "success",

                title: "Order Placed",

                message:
                    `Order #${action.payload.orderNumber} has been placed successfully.`

            })

        );

        /*
        ==========================================
        Future Integrations
        ==========================================

        inventory.reserveStock(...)

        payment.generateInvoice(...)

        courier.assign(...)

        loyalty.rewardPoints(...)

        analytics.trackOrder(...)

        */

    }

});

/*
|--------------------------------------------------------------------------
| Order Cancelled
|--------------------------------------------------------------------------
*/

listenerMiddleware.startListening({

    actionCreator: cancelOrderAction.fulfilled,

    effect: async (action, { dispatch }) => {

        dispatch(

            enqueueToast({

                type: "warning",

                title: "Order Cancelled",

                message:
                    `Order #${action.payload.orderNumber} has been cancelled.`

            })

        );

        dispatch(loadOrdersAction());

        /*
        ==========================================
        Future Integrations
        ==========================================

        inventory.restoreStock(...)

        payment.processRefund(...)

        analytics.trackCancellation(...)

        */

    }

});