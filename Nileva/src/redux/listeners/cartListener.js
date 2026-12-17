import listenerMiddleware from "../middleware/listenerMiddleware";

import {
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart
} from "../slices/cart/cartSlice";

import {
    loadRecommendationsAction
} from "../slices/product/productActions";

import {
    enqueueToast
} from "../slices/notification/notificationSlice";

/*
|--------------------------------------------------------------------------
| Add To Cart
|--------------------------------------------------------------------------
*/

listenerMiddleware.startListening({

    actionCreator: addToCart,

    effect: async (action, listenerApi) => {

        const { dispatch, getState } = listenerApi;

        const cart = getState().cart;

        /*
        ==========================================
        Future Business Logic
        ==========================================
        */

        // Validate Stock

        // Calculate Shipping

        // Calculate Taxes

        // Save Cart

        /*
        ==========================================
        Refresh Recommendations
        ==========================================
        */

        dispatch(loadRecommendationsAction());

        /*
        ==========================================
        Toast
        ==========================================
        */

        dispatch(

            enqueueToast({

                type: "success",

                title: "Cart Updated",

                message: `${action.payload.name} added to cart.`

            })

        );

        /*
        ==========================================
        Future Integrations
        ==========================================

        analytics.track(...)

        */

        console.log("Current Cart:", cart);

    }

});

/*
|--------------------------------------------------------------------------
| Remove From Cart
|--------------------------------------------------------------------------
*/

listenerMiddleware.startListening({

    actionCreator: removeFromCart,

    effect: async (action, { dispatch }) => {

        dispatch(

            enqueueToast({

                type: "info",

                title: "Removed",

                message: `${action.payload.name} removed from cart.`

            })

        );

    }

});

/*
|--------------------------------------------------------------------------
| Update Quantity
|--------------------------------------------------------------------------
*/

listenerMiddleware.startListening({

    actionCreator: updateQuantity,

    effect: async (_, { dispatch }) => {

        /*
        ==========================================
        Future Business Logic
        ==========================================

        Recalculate totals

        Validate stock

        Refresh shipping cost

        */

        dispatch(loadRecommendationsAction());

    }

});

/*
|--------------------------------------------------------------------------
| Clear Cart
|--------------------------------------------------------------------------
*/

listenerMiddleware.startListening({

    actionCreator: clearCart,

    effect: async (_, { dispatch }) => {

        dispatch(

            enqueueToast({

                type: "success",

                title: "Cart Cleared",

                message: "Your shopping cart has been emptied."

            })

        );

    }

});