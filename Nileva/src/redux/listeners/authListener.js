/**
 * Using Redux Toolkit's listener middleware, you can automatically react to important events. For example:

When loginUser.fulfilled is dispatched:
Load the user's cart.
Load the wishlist.
Load notifications.
Load managed stores.
When logoutUser.fulfilled is dispatched:
Clear the cart.
Clear the wishlist.
Clear checkout.
Clear notifications.
Remove tokens from local storage.

This keeps your reducers focused on state updates while placing application-wide side effects in a dedicated layer. As TradePulse grows into a large multi-service platform, listener middleware will help keep the architecture clean and maintainable.
 */

import listenerMiddleware from "../middleware/listenerMiddleware";

import { loginSuccess, logout } from "../slices/auth/authSlice";

import { loadCartAction } from "../slices/cart/cartActions";
import { loadWishlistAction } from "../slices/wishlist/wishlistActions";
import { loadNotificationsAction } from "../slices/notification/notificationActions";
import { loadOrdersAction } from "../slices/order/orderActions";

/*
|--------------------------------------------------------------------------
| Login Listener
|--------------------------------------------------------------------------
*/

listenerMiddleware.startListening({

    actionCreator: loginSuccess,

    effect: async (action, listenerApi) => {

        const { dispatch } = listenerApi;

        /*
        ==========================================
        Load User Resources
        ==========================================
        */

        dispatch(loadCartAction());

        dispatch(loadWishlistAction());

        dispatch(loadNotificationsAction());

        dispatch(loadOrdersAction());

        /*
        ==========================================
        Future Integrations
        ==========================================

        websocket.connect();

        notificationSocket.connect();

        analytics.identify(action.payload.user.id);

        navigate("/dashboard");

        */

    }

});

/*
|--------------------------------------------------------------------------
| Logout Listener
|--------------------------------------------------------------------------
*/

listenerMiddleware.startListening({

    actionCreator: logout,

    effect: async (_, listenerApi) => {

        const { dispatch } = listenerApi;

        /*
        ==========================================
        Reset Business Modules
        ==========================================
        */

        // dispatch(resetCart());

        // dispatch(resetWishlist());

        // dispatch(resetNotificationState());

        // dispatch(resetOrderState());

        /*
        ==========================================
        Future Integrations
        ==========================================

        websocket.disconnect();

        notificationSocket.disconnect();

        analytics.reset();

        localStorage.clear();

        navigate("/login");

        */

    }

});