import {
    NOTIFICATION_TYPES,
    NOTIFICATION_CATEGORY
} from "./constants";

/*
|--------------------------------------------------------------------------
| Priority
|--------------------------------------------------------------------------
*/

const PRIORITY = {

    HIGH: 3,

    MEDIUM: 2,

    LOW: 1

};

/*
|--------------------------------------------------------------------------
| Notification Priority
|--------------------------------------------------------------------------
*/

export const getNotificationPriority = (
    notification
) => {

    switch (notification.category) {

        case NOTIFICATION_CATEGORY.ORDER:

            return PRIORITY.HIGH;

        case NOTIFICATION_CATEGORY.PAYMENT:

            return PRIORITY.HIGH;

        case NOTIFICATION_CATEGORY.INVENTORY:

            return PRIORITY.MEDIUM;

        case NOTIFICATION_CATEGORY.SYSTEM:

            return PRIORITY.MEDIUM;

        case NOTIFICATION_CATEGORY.PROMOTION:

            return PRIORITY.LOW;

        default:

            return PRIORITY.LOW;

    }

};

/*
|--------------------------------------------------------------------------
| Icons
|--------------------------------------------------------------------------
*/

export const getNotificationIcon = (
    type
) => {

    switch (type) {

        case NOTIFICATION_TYPES.SUCCESS:

            return "check_circle";

        case NOTIFICATION_TYPES.ERROR:

            return "error";

        case NOTIFICATION_TYPES.WARNING:

            return "warning";

        case NOTIFICATION_TYPES.INFO:

        default:

            return "info";

    }

};

/*
|--------------------------------------------------------------------------
| Colors
|--------------------------------------------------------------------------
*/

export const getNotificationColor = (
    type
) => {

    switch (type) {

        case NOTIFICATION_TYPES.SUCCESS:

            return "#16A34A";

        case NOTIFICATION_TYPES.ERROR:

            return "#DC2626";

        case NOTIFICATION_TYPES.WARNING:

            return "#F59E0B";

        case NOTIFICATION_TYPES.INFO:

        default:

            return "#2563EB";

    }

};

/*
|--------------------------------------------------------------------------
| Unread
|--------------------------------------------------------------------------
*/

export const getUnreadNotifications = (
    notifications = []
) => {

    return notifications.filter(

        notification =>

            !notification.read

    );

};

export const getUnreadCount = (
    notifications = []
) => {

    return getUnreadNotifications(
        notifications
    ).length;

};

/*
|--------------------------------------------------------------------------
| Mark Read
|--------------------------------------------------------------------------
*/

export const markAsRead = (
    notifications = [],
    id
) => {

    return notifications.map(

        notification =>

            notification.id === id

                ? {

                    ...notification,

                    read: true

                }

                : notification

    );

};

export const markAllAsRead = (
    notifications = []
) => {

    return notifications.map(

        notification => ({

            ...notification,

            read: true

        })

    );

};

/*
|--------------------------------------------------------------------------
| Group By Category
|--------------------------------------------------------------------------
*/

export const groupNotifications = (
    notifications = []
) => {

    return notifications.reduce(

        (groups, notification) => {

            const category =
                notification.category;

            if (!groups[category]) {

                groups[category] = [];

            }

            groups[category].push(
                notification
            );

            return groups;

        },

        {}

    );

};

/*
|--------------------------------------------------------------------------
| Sort
|--------------------------------------------------------------------------
*/

export const sortNotifications = (
    notifications = []
) => {

    return [...notifications].sort(

        (a, b) => {

            const priorityDiff =

                getNotificationPriority(b) -

                getNotificationPriority(a);

            if (priorityDiff !== 0) {

                return priorityDiff;

            }

            return (

                new Date(b.createdAt) -

                new Date(a.createdAt)

            );

        }

    );

};

/*
|--------------------------------------------------------------------------
| Expired
|--------------------------------------------------------------------------
*/

export const removeExpiredNotifications = (
    notifications = []
) => {

    const now = new Date();

    return notifications.filter(

        notification =>

            !notification.expiresAt ||

            new Date(
                notification.expiresAt
            ) > now

    );

};

/*
|--------------------------------------------------------------------------
| Summary
|--------------------------------------------------------------------------
*/

export const buildNotificationSummary = (
    notifications = []
) => {

    return {

        total:

            notifications.length,

        unread:

            getUnreadCount(
                notifications
            ),

        read:

            notifications.length -

            getUnreadCount(
                notifications
            ),

        grouped:

            groupNotifications(
                notifications
            )

    };

};