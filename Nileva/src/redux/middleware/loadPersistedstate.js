const slices = [

    "auth",

    "cart",

    "wishlist",

    "notification"

];

export default function loadPersistedState() {

    const persistedState = {};

    slices.forEach((slice) => {

        try {

            const data = localStorage.getItem(

                `tradepulse_${slice}`

            );

            if (data) {

                persistedState[slice] =

                    JSON.parse(data);

            }

        } catch (error) {

            console.error(

                `Unable to restore ${slice}`,

                error

            );

        }

    });

    return persistedState;

}