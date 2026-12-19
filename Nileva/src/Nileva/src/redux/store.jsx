import { configureStore } from "@reduxjs/toolkit";

// ==============================
// Import reducers
// ==============================
import authReducer from "./slices/auth/authSlice";
import shopReducer from "./slices/shop/shopSliceSlice";


// ==============================
// Custom Middleware
// ==============================
import logger from "./middleware/logger";
import analytics from "./middleware/analytics";
import persistence from "./middleware/persistance";
import loadPersistedState from "./middleware/loadPersistedstate";
import listenerMiddleware from "./middleware/listenerMiddleware";

const preloadedState = loadPersistedState();

// ==============================
// Configure Store
// ==============================
const store = configureStore({
  reducer: {
    auth: authReducer,
    shop: shopReducer
  },

  preloadedState,

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    })
      .prepend(listenerMiddleware.middleware)
      .concat(logger, analytics, persistence),

  devTools: import.meta.env.DEV,
});

export default store;