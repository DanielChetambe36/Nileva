import { createSelector } from "@reduxjs/toolkit";

/*
|--------------------------------------------------------------------------
| Base Selector
|--------------------------------------------------------------------------
*/

const selectNotificationState = (state) => state.notification;

/*
|--------------------------------------------------------------------------
| Notifications
|--------------------------------------------------------------------------
*/

export const selectNotifications = (state) =>
    selectNotificationState(state).notifications;

export const selectUnreadNotifications = (state) =>
    selectNotificationState(state).unreadNotifications;

export const selectSelectedNotification = (state) =>
    selectNotificationState(state).selectedNotification;

export const selectUnreadCount = (state) =>
    selectNotificationState(state).unreadCount;

/*
|--------------------------------------------------------------------------
| Toasts
|--------------------------------------------------------------------------
*/

export const selectToastQueue = (state) =>
    selectNotificationState(state).toastQueue;

/*
|--------------------------------------------------------------------------
| Announcements
|--------------------------------------------------------------------------
*/

export const selectAnnouncements = (state) =>
    selectNotificationState(state).announcements;

/*
|--------------------------------------------------------------------------
| Preferences
|--------------------------------------------------------------------------
*/

export const selectNotificationPreferences = (state) =>
    selectNotificationState(state).preferences;

/*
|--------------------------------------------------------------------------
| Statistics
|--------------------------------------------------------------------------
*/

export const selectNotificationStatistics = (state) =>
    selectNotificationState(state).statistics;

/*
|--------------------------------------------------------------------------
| Loading
|--------------------------------------------------------------------------
*/

export const selectNotificationLoading = (state) =>
    selectNotificationState(state).loading;

/*
|--------------------------------------------------------------------------
| Errors
|--------------------------------------------------------------------------
*/

export const selectNotificationErrors = (state) =>
    selectNotificationState(state).error;

/*
|--------------------------------------------------------------------------
| Memoized Selectors
|--------------------------------------------------------------------------
*/

/**
 * Has Unread Notifications
 */
export const selectHasUnreadNotifications =
createSelector(
    [selectUnreadCount],
    (count) => count > 0
);

/**
 * Critical Notifications
 */
export const selectCriticalNotifications =
createSelector(
    [selectNotifications],
    (notifications) =>
        notifications.filter(
            notification =>
                notification.priority === "CRITICAL"
        )
);

/**
 * High Priority Notifications
 */
export const selectHighPriorityNotifications =
createSelector(
    [selectNotifications],
    (notifications) =>
        notifications.filter(
            notification =>
                notification.priority === "HIGH"
        )
);

/**
 * Order Notifications
 */
export const selectOrderNotifications =
createSelector(
    [selectNotifications],
    (notifications) =>
        notifications.filter(
            notification =>
                notification.category === "ORDER"
        )
);

/**
 * Payment Notifications
 */
export const selectPaymentNotifications =
createSelector(
    [selectNotifications],
    (notifications) =>
        notifications.filter(
            notification =>
                notification.category === "PAYMENT"
        )
);

/**
 * Inventory Notifications
 */
export const selectInventoryNotifications =
createSelector(
    [selectNotifications],
    (notifications) =>
        notifications.filter(
            notification =>
                notification.category === "INVENTORY"
        )
);

/**
 * Promotion Notifications
 */
export const selectPromotionNotifications =
createSelector(
    [selectNotifications],
    (notifications) =>
        notifications.filter(
            notification =>
                notification.category === "PROMOTION"
        )
);

/**
 * System Notifications
 */
export const selectSystemNotifications =
createSelector(
    [selectNotifications],
    (notifications) =>
        notifications.filter(
            notification =>
                notification.category === "SYSTEM"
        )
);

/**
 * Recent Notifications
 */
export const selectRecentNotifications =
createSelector(
    [selectNotifications],
    (notifications) =>
        [...notifications]
            .sort(
                (a, b) =>
                    new Date(b.createdAt) -
                    new Date(a.createdAt)
            )
            .slice(0, 10)
);

/**
 * Notification Summary
 */
export const selectNotificationSummary =
createSelector(
    [
        selectUnreadCount,
        selectNotificationStatistics,
        selectCriticalNotifications
    ],
    (
        unreadCount,
        statistics,
        criticalNotifications
    ) => ({
        unreadCount,
        total: statistics.total,
        critical: criticalNotifications.length,
        hasUnread: unreadCount > 0
    })
);