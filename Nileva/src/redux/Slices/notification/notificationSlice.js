import { createSlice } from "@reduxjs/toolkit";

import {
    loadNotificationsAction,
    loadUnreadNotificationsAction,
    loadNotificationAction,
    markNotificationAsReadAction,
    markAllNotificationsAsReadAction,
    deleteNotificationAction,
    deleteAllNotificationsAction,
    loadNotificationPreferencesAction,
    updateNotificationPreferencesAction,
    loadAnnouncementsAction,
    loadNotificationStatsAction
} from "./notificationActions";

const initialState = {

    /*
    ==========================================
    Notifications
    ==========================================
    */

    notifications: [],

    unreadNotifications: [],

    selectedNotification: null,

    unreadCount: 0,

    /*
    ==========================================
    Toasts
    ==========================================
    */

    toastQueue: [],

    /*
    ==========================================
    Announcements
    ==========================================
    */

    announcements: [],

    /*
    ==========================================
    Preferences
    ==========================================
    */

    preferences: {

        email: true,

        sms: true,

        push: true,

        inApp: true

    },

    /*
    ==========================================
    Statistics
    ==========================================
    */

    statistics: {

        total: 0,

        unread: 0,

        read: 0,

        critical: 0

    },

    /*
    ==========================================
    Loading
    ==========================================
    */

    loading: {

        notifications: false,

        preferences: false,

        announcements: false,

        statistics: false

    },

    /*
    ==========================================
    Errors
    ==========================================
    */

    error: {

        notifications: null,

        preferences: null,

        announcements: null,

        statistics: null

    }

};

const notificationSlice = createSlice({

    name: "notification",

    initialState,

    reducers: {

        /*
        ==========================================
        Toasts
        ==========================================
        */

        enqueueToast(state, action) {

            state.toastQueue.push(action.payload);

        },

        dequeueToast(state) {

            state.toastQueue.shift();

        },

        clearToastQueue(state) {

            state.toastQueue = [];

        },

        /*
        ==========================================
        Real-Time Notifications
        ==========================================
        */

        notificationReceived(state, action) {

            state.notifications.unshift(action.payload);

            state.unreadNotifications.unshift(action.payload);

            state.unreadCount++;

        },

        /*
        ==========================================
        Utilities
        ==========================================
        */

        clearNotificationErrors(state) {

            Object.keys(state.error).forEach(key => {

                state.error[key] = null;

            });

        },

        resetNotificationState() {

            return initialState;

        }

    },

    extraReducers: (builder) => {

        builder

        /*
        ==========================================
        Load Notifications
        ==========================================
        */

        .addCase(loadNotificationsAction.fulfilled,
            (state, action) => {

                state.notifications = action.payload;

            })

        .addCase(loadUnreadNotificationsAction.fulfilled,
            (state, action) => {

                state.unreadNotifications = action.payload;

                state.unreadCount =
                    action.payload.length;

            })

        .addCase(loadNotificationAction.fulfilled,
            (state, action) => {

                state.selectedNotification =
                    action.payload;

            })

        /*
        ==========================================
        Mark Read
        ==========================================
        */

        .addCase(markNotificationAsReadAction.fulfilled,
            (state, action) => {

                const id = action.payload.id;

                state.notifications =
                    state.notifications.map(notification =>

                        notification.id === id

                            ? action.payload

                            : notification

                    );

                state.unreadNotifications =
                    state.unreadNotifications.filter(

                        notification =>
                            notification.id !== id

                    );

                state.unreadCount =
                    state.unreadNotifications.length;

            })

        .addCase(markAllNotificationsAsReadAction.fulfilled,
            (state) => {

                state.unreadNotifications = [];

                state.unreadCount = 0;

            })

        /*
        ==========================================
        Delete
        ==========================================
        */

        .addCase(deleteNotificationAction.fulfilled,
            (state, action) => {

                const id = action.payload.id;

                state.notifications =
                    state.notifications.filter(

                        notification =>
                            notification.id !== id

                    );

                state.unreadNotifications =
                    state.unreadNotifications.filter(

                        notification =>
                            notification.id !== id

                    );

                state.unreadCount =
                    state.unreadNotifications.length;

            })

        .addCase(deleteAllNotificationsAction.fulfilled,
            (state) => {

                state.notifications = [];

                state.unreadNotifications = [];

                state.unreadCount = 0;

            })

        /*
        ==========================================
        Preferences
        ==========================================
        */

        .addCase(loadNotificationPreferencesAction.fulfilled,
            (state, action) => {

                state.preferences = action.payload;

            })

        .addCase(updateNotificationPreferencesAction.fulfilled,
            (state, action) => {

                state.preferences = action.payload;

            })

        /*
        ==========================================
        Announcements
        ==========================================
        */

        .addCase(loadAnnouncementsAction.fulfilled,
            (state, action) => {

                state.announcements =
                    action.payload;

            })

        /*
        ==========================================
        Statistics
        ==========================================
        */

        .addCase(loadNotificationStatsAction.fulfilled,
            (state, action) => {

                state.statistics =
                    action.payload;

            });

    }

});

export const {

    enqueueToast,

    dequeueToast,

    clearToastQueue,

    notificationReceived,

    clearNotificationErrors,

    resetNotificationState

} = notificationSlice.actions;

export default notificationSlice.reducer;