import { configureStore } from "@reduxjs/toolkit";

// ==============================
// Product
// ==============================
import productReducer from "./slices/product/productSlice";
import productDetailReducer from "./slices/productDetail/productDetailSlice";

// ==============================
// Shopping
// ==============================
import cartReducer from "./slices/cart/cartSlice";
import wishlistReducer from "./slices/wishlist/wishlistSlice";

// ==============================
// Authentication
// ==============================
import authReducer from "./slices/auth/authSlice";

// ==============================
// Checkout & Payments
// ==============================
import checkoutReducer from "./slices/checkout/checkoutSlice";
import paymentReducer from "./slices/payment/paymentSlice";

// ==============================
// Orders
// ==============================
import orderReducer from "./slices/order/orderSlice";

/**Shops */
import shopReducer from "./slices/shops/shopSlice";

// ==============================
// Notifications
// ==============================
import notificationReducer from "./slices/notification/notificationSlice";

// ==============================
// Custom Middleware
// ==============================
import logger from "./middleware/logger";
import analytics from "./middleware/analytics";
import persistence from "./middleware/persistence";
import loadPersistedState from "./middleware/loadPersistedstate";
import listenerMiddleware from "./middleware/listenerMiddleware";

const preloadedState = loadPersistedState();

// ==============================
// Configure Store
// ==============================
const store = configureStore({
  reducer: {
    // Marketplace
    product: productReducer,
    productDetail: productDetailReducer,

    // Shopping
    shops: shopReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,

    // Authentication
    auth: authReducer,

    // Checkout
    checkout: checkoutReducer,
    payment: paymentReducer,

    // Orders
    order: orderReducer,

    // Notifications
    notification: notificationReducer,
  },

  preloadedState,

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }) .prepend(listenerMiddleware.middleware)
    .concat(logger, analytics, persistence),

  devTools: import.meta.env.DEV,
});

export default store;