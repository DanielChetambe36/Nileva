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


    /**
     * notification-service
│
├── src/main/java/org/tradepulse/notificationservice
│
├── config
│   ├── KafkaConfig.java
│   ├── OpenApiConfig.java
│   ├── SecurityConfig.java
│   └── JacksonConfig.java
│
├── controller
│   └── NotificationController.java
│
├── dto
│   ├── request
│   │   ├── NotificationPreferencesRequest.java
│   │   └── RegisterDeviceRequest.java
│   │
│   └── response
│       ├── NotificationResponse.java
│       ├── NotificationPreferencesResponse.java
│       ├── NotificationStatisticsResponse.java
│       └── AnnouncementResponse.java
│
├── entity
│   ├── Notification.java
│   ├── NotificationPreference.java
│   ├── NotificationDevice.java
│   ├── Announcement.java
│   └── ToastNotification.java
│
├── enums
│   ├── NotificationCategory.java
│   ├── NotificationType.java
│   └── DeliveryChannel.java
│
├── repository
│   ├── NotificationRepository.java
│   ├── NotificationPreferenceRepository.java
│   ├── NotificationDeviceRepository.java
│   ├── AnnouncementRepository.java
│   └── ToastNotificationRepository.java
│
├── service
│   ├── NotificationService.java
│   ├── NotificationPreferenceService.java
│   ├── NotificationDeviceService.java
│   ├── AnnouncementService.java
│   └── NotificationDeliveryService.java
│
├── service/impl
│   ├── NotificationServiceImpl.java
│   ├── NotificationPreferenceServiceImpl.java
│   ├── NotificationDeviceServiceImpl.java
│   ├── AnnouncementServiceImpl.java
│   └── NotificationDeliveryServiceImpl.java
│
├── event
│   ├── listener
│   │   ├── OrderEventListener.java
│   │   ├── PaymentEventListener.java
│   │   ├── CourierEventListener.java
│   │   ├── BillingEventListener.java
│   │   └── PromotionEventListener.java
│   │
│   └── model
│       ├── OrderEvent.java
│       ├── PaymentEvent.java
│       ├── DeliveryEvent.java
│       └── PromotionEvent.java
│
├── exception
│   ├── NotificationNotFoundException.java
│   ├── NotificationPreferenceNotFoundException.java
│   └── GlobalExceptionHandler.java
│
├── security
│   ├── JwtAuthenticationFilter.java
│   ├── JwtService.java
│   ├── JwtAuthenticationEntryPoint.java
│   └── JwtAccessDeniedHandler.java
│
└── NotificationServiceApplication.java

src/main/resources
│
├── db/migration
│   ├── V1__create_notifications_table.sql
│   ├── V2__create_notification_preferences_table.sql
│   ├── V3__create_notification_devices_table.sql
│   ├── V4__create_announcements_table.sql
│   └── V5__create_toast_notifications_table.sql
│
└── application.yml
     */

/** */