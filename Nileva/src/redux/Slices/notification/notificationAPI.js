import apiClient from "../../../services/apiClient";

/*
|--------------------------------------------------------------------------
| Notifications
|--------------------------------------------------------------------------
*/

/**
 * Get all notifications
 */
export const getNotifications = () =>
    apiClient.get("/notifications");

/**
 * Get unread notifications
 */
export const getUnreadNotifications = () =>
    apiClient.get("/notifications/unread");

/**
 * Get notification by ID
 */
export const getNotificationById = (notificationId) =>
    apiClient.get(`/notifications/${notificationId}`);

/*
|--------------------------------------------------------------------------
| Read Status
|--------------------------------------------------------------------------
*/

/**
 * Mark one notification as read
 */
export const markAsRead = (notificationId) =>
    apiClient.post(`/notifications/${notificationId}/read`);

/**
 * Mark all notifications as read
 */
export const markAllAsRead = () =>
    apiClient.post("/notifications/read-all");

/*
|--------------------------------------------------------------------------
| Delete
|--------------------------------------------------------------------------
*/

/**
 * Delete notification
 */
export const deleteNotification = (notificationId) =>
    apiClient.delete(`/notifications/${notificationId}`);

/**
 * Delete all notifications
 */
export const deleteAllNotifications = () =>
    apiClient.delete("/notifications");

/*
|--------------------------------------------------------------------------
| Preferences
|--------------------------------------------------------------------------
*/

/**
 * Get notification preferences
 */
export const getNotificationPreferences = () =>
    apiClient.get("/notifications/preferences");

/**
 * Update notification preferences
 */
export const updateNotificationPreferences = (preferences) =>
    apiClient.put(
        "/notifications/preferences",
        preferences
    );

/*
|--------------------------------------------------------------------------
| Device Registration
|--------------------------------------------------------------------------
*/

/**
 * Register push notification device
 */
export const registerDevice = (deviceToken) =>
    apiClient.post(
        "/notifications/devices",
        {
            deviceToken
        }
    );

/**
 * Unregister device
 */
export const unregisterDevice = (deviceToken) =>
    apiClient.delete(
        `/notifications/devices/${deviceToken}`
    );

/*
|--------------------------------------------------------------------------
| Announcement
|--------------------------------------------------------------------------
*/

/**
 * Load system announcements
 */
export const getAnnouncements = () =>
    apiClient.get("/notifications/announcements");

/*
|--------------------------------------------------------------------------
| Toast Queue
|--------------------------------------------------------------------------
*/

/**
 * Acknowledge toast
 */
export const acknowledgeToast = (toastId) =>
    apiClient.post(
        `/notifications/toasts/${toastId}/acknowledge`
    );

export const getNotificationsByCategory = (
    category
) =>
    apiClient.get(
        `/notifications/category/${category}`
    );
    
export const searchNotifications = (
    keyword
) =>
    apiClient.get(
        `/notifications/search?query=${encodeURIComponent(keyword)}`
    );    

export const getNotificationStats = () =>
    apiClient.get(
        "/notifications/statistics"
    );    