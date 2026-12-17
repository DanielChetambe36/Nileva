import { createAsyncThunk } from "@reduxjs/toolkit";

import {
    getNotifications,
    getUnreadNotifications,
    getNotificationById,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    deleteAllNotifications,
    getNotificationPreferences,
    updateNotificationPreferences,
    registerDevice,
    unregisterDevice,
    getAnnouncements,
    acknowledgeToast,
    getNotificationsByCategory,
    searchNotifications,
    getNotificationStats
} from "./notificationAPI";

/*
|--------------------------------------------------------------------------
| Notifications
|--------------------------------------------------------------------------
*/

export const loadNotificationsAction =
createAsyncThunk(

    "notification/loadNotifications",

    async (_, { rejectWithValue }) => {

        try {

            return await getNotifications();

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

export const loadUnreadNotificationsAction =
createAsyncThunk(

    "notification/loadUnread",

    async (_, { rejectWithValue }) => {

        try {

            return await getUnreadNotifications();

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

export const loadNotificationAction =
createAsyncThunk(

    "notification/loadNotification",

    async (notificationId, { rejectWithValue }) => {

        try {

            return await getNotificationById(notificationId);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Read Status
|--------------------------------------------------------------------------
*/

export const markNotificationAsReadAction =
createAsyncThunk(

    "notification/markAsRead",

    async (notificationId, { rejectWithValue }) => {

        try {

            return await markAsRead(notificationId);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

export const markAllNotificationsAsReadAction =
createAsyncThunk(

    "notification/markAllAsRead",

    async (_, { rejectWithValue }) => {

        try {

            return await markAllAsRead();

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Delete
|--------------------------------------------------------------------------
*/

export const deleteNotificationAction =
createAsyncThunk(

    "notification/delete",

    async (notificationId, { rejectWithValue }) => {

        try {

            return await deleteNotification(notificationId);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

export const deleteAllNotificationsAction =
createAsyncThunk(

    "notification/deleteAll",

    async (_, { rejectWithValue }) => {

        try {

            return await deleteAllNotifications();

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Preferences
|--------------------------------------------------------------------------
*/

export const loadNotificationPreferencesAction =
createAsyncThunk(

    "notification/loadPreferences",

    async (_, { rejectWithValue }) => {

        try {

            return await getNotificationPreferences();

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

export const updateNotificationPreferencesAction =
createAsyncThunk(

    "notification/updatePreferences",

    async (preferences, { rejectWithValue }) => {

        try {

            return await updateNotificationPreferences(preferences);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Device Registration
|--------------------------------------------------------------------------
*/

export const registerDeviceAction =
createAsyncThunk(

    "notification/registerDevice",

    async (deviceToken, { rejectWithValue }) => {

        try {

            return await registerDevice(deviceToken);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

export const unregisterDeviceAction =
createAsyncThunk(

    "notification/unregisterDevice",

    async (deviceToken, { rejectWithValue }) => {

        try {

            return await unregisterDevice(deviceToken);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Announcements
|--------------------------------------------------------------------------
*/

export const loadAnnouncementsAction =
createAsyncThunk(

    "notification/loadAnnouncements",

    async (_, { rejectWithValue }) => {

        try {

            return await getAnnouncements();

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Toast Queue
|--------------------------------------------------------------------------
*/

export const acknowledgeToastAction =
createAsyncThunk(

    "notification/acknowledgeToast",

    async (toastId, { rejectWithValue }) => {

        try {

            return await acknowledgeToast(toastId);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Search & Categories
|--------------------------------------------------------------------------
*/

export const loadNotificationsByCategoryAction =
createAsyncThunk(

    "notification/loadByCategory",

    async (category, { rejectWithValue }) => {

        try {

            return await getNotificationsByCategory(category);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

export const searchNotificationsAction =
createAsyncThunk(

    "notification/search",

    async (keyword, { rejectWithValue }) => {

        try {

            return await searchNotifications(keyword);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Statistics
|--------------------------------------------------------------------------
*/

export const loadNotificationStatsAction =
createAsyncThunk(

    "notification/loadStats",

    async (_, { rejectWithValue }) => {

        try {

            return await getNotificationStats();

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);