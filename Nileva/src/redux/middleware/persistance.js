/*
|--------------------------------------------------------------------------
| Redux Persistence Middleware
|--------------------------------------------------------------------------
|
| Persists selected Redux slices to localStorage.
|
*/

const PERSISTED_SLICES = [

    "auth",

    "cart",

    "wishlist",

    "notification"

];

const persistence = (store) => (next) => (action) => {

    const result = next(action);

    try {

        const state = store.getState();

        PERSISTED_SLICES.forEach((slice) => {

            localStorage.setItem(

                `tradepulse_${slice}`,

                JSON.stringify(state[slice])

            );

        });

    } catch (error) {

        console.error(

            "Persistence Error:",

            error

        );

    }

    return result;

};

export default persistence;