
import { configureStore } from "@reduxjs/toolkit";

// Authentication
import authReducer from "./slices/auth/authSlice";

// Custom middleware
import logger from "./middleware/logger";
import analytics from "./middleware/analytics";
import persistence from "./middleware/persistance";
import loadPersistedState from "./middleware/loadPersistedstate";
import listenerMiddleware from "./middleware/listenerMiddleware";

// API client
import apiClient, { injectStore } from "../services/apiClient";

const preloadedState = loadPersistedState();

const store = configureStore({
    reducer: {
        auth: authReducer,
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

// Give API client access to Redux state
injectStore(store);

export default store;
