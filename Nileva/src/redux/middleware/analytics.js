/*
|--------------------------------------------------------------------------
| Redux Analytics Middleware
|--------------------------------------------------------------------------
|
| Tracks business events dispatched through Redux.
| This middleware can later forward events to:
| - Spring Boot Analytics Service
| - Google Analytics
| - Mixpanel
| - Segment
| - PostHog
|
*/

const trackedActions = {

    /*
    ===========================
    Product
    ===========================
    */

    "product/loadProducts": "PRODUCTS_VIEWED",

    "product/search": "PRODUCT_SEARCHED",

    "product/viewProduct": "PRODUCT_VIEWED",

    /*
    ===========================
    Cart
    ===========================
    */

    "cart/addToCart": "PRODUCT_ADDED_TO_CART",

    "cart/removeFromCart": "PRODUCT_REMOVED_FROM_CART",

    /*
    ===========================
    Wishlist
    ===========================
    */

    "wishlist/add": "PRODUCT_WISHLISTED",

    "wishlist/remove": "PRODUCT_REMOVED_FROM_WISHLIST",

    /*
    ===========================
    Checkout
    ===========================
    */

    "checkout/start": "CHECKOUT_STARTED",

    "checkout/complete": "CHECKOUT_COMPLETED",

    /*
    ===========================
    Payment
    ===========================
    */

    "payment/process": "PAYMENT_STARTED",

    "payment/success": "PAYMENT_COMPLETED",

    /*
    ===========================
    Orders
    ===========================
    */

    "order/create": "ORDER_CREATED",

    "order/cancel": "ORDER_CANCELLED",

    /*
    ===========================
    Authentication
    ===========================
    */

    "auth/login": "USER_LOGIN",

    "auth/logout": "USER_LOGOUT"

};

const analytics = (store) => (next) => (action) => {

    const result = next(action);

    const eventName = trackedActions[action.type];

    if (eventName) {

        const analyticsEvent = {

            event: eventName,

            action: action.type,

            payload: action.payload,

            timestamp: new Date().toISOString()

        };

        console.log(
            "Analytics Event:",
            analyticsEvent
        );

        /*
        ======================================
        Future Integration
        ======================================

        analyticsService.track(analyticsEvent);

        */

    }

    return result;

};

export default analytics;