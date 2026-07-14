/*
|--------------------------------------------------------------------------
| Redux Logger Middleware
|--------------------------------------------------------------------------
|
| Logs dispatched actions and state changes.
| Enabled only during development.
|
*/

const logger = (store) => (next) => (action) => {

    if (import.meta.env.DEV) {

        console.groupCollapsed(
            `%cRedux Action`,
            "color:#2563eb;font-weight:bold;"
        );

        console.log("Action Type:", action.type);

        console.log("Payload:", action.payload);

        console.log(
            "Previous State:",
            store.getState()
        );

    }

    const result = next(action);

    if (import.meta.env.DEV) {

        console.log(
            "Next State:",
            store.getState()
        );

        console.groupEnd();

    }

    return result;

};

export default logger;