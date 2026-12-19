import listenerMiddleware from "../middleware/listenerMiddleware";

import {
    notificationReceived,
    enqueueToast
} from "../slices/notification/notificationSlice";

import {
    markNotificationAsReadAction
} from "../slices/notification/notificationActions";

/*
|--------------------------------------------------------------------------
| New Notification
|--------------------------------------------------------------------------
*/

listenerMiddleware.startListening({

    actionCreator: notificationReceived,

    effect: async (action, { dispatch }) => {

        const notification = action.payload;

        /*
        ==========================================
        Show Toast
        ==========================================
        */

        dispatch(

            enqueueToast({

                type: notification.type || "info",

                title: notification.title,

                message: notification.message

            })

        );

        /*
        ==========================================
        Future Integrations
        ==========================================

        browserNotification.show(notification);

        notificationSound.play();

        analytics.trackNotification(notification);

        */

    }

});

/*
|--------------------------------------------------------------------------
| Notification Read
|--------------------------------------------------------------------------
*/

listenerMiddleware.startListening({

    actionCreator: markNotificationAsReadAction.fulfilled,

    effect: async (action) => {

        /*
        ==========================================
        Future Integrations
        ==========================================

        analytics.trackNotificationRead(action.payload);

        syncReadStatus();

        */

        console.log(
            `Notification ${action.payload.id} marked as read.`
        );

    }

});

/*
|--------------------------------------------------------------------------
| Critical Notifications
|--------------------------------------------------------------------------
*/

listenerMiddleware.startListening({

    predicate: (action) =>

        action.type === notificationReceived.type &&
        action.payload.priority === "CRITICAL",

    effect: async (action, { dispatch }) => {

        dispatch(

            enqueueToast({

                type: "error",

                title: "Critical Alert",

                message: action.payload.message

            })

        );

        /*
        ==========================================
        Future Integrations
        ==========================================

        playCriticalAlert();

        openAlertModal();

        sendDesktopNotification();

        */

    }

});