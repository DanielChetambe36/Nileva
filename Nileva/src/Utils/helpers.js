/*
|--------------------------------------------------------------------------
| Delay
|--------------------------------------------------------------------------
*/

/**
 * Pause execution
 */
export const sleep = (ms) =>

    new Promise((resolve) =>

        setTimeout(resolve, ms)

    );

/*
|--------------------------------------------------------------------------
| Debounce
|--------------------------------------------------------------------------
*/

/**
 * Delay function execution until
 * user stops calling it.
 */
export const debounce = (

    callback,

    delay = 500

) => {

    let timer;

    return (...args) => {

        clearTimeout(timer);

        timer = setTimeout(

            () => callback(...args),

            delay

        );

    };

};

/*
|--------------------------------------------------------------------------
| Throttle
|--------------------------------------------------------------------------
*/

/**
 * Execute once within
 * specified interval.
 */
export const throttle = (

    callback,

    delay = 500

) => {

    let waiting = false;

    return (...args) => {

        if (waiting) return;

        callback(...args);

        waiting = true;

        setTimeout(() => {

            waiting = false;

        }, delay);

    };

};

/*
|--------------------------------------------------------------------------
| Generate ID
|--------------------------------------------------------------------------
*/

/**
 * Generate random ID
 */
export const generateId = (

    prefix = ""

) =>

    `${prefix}${Date.now()}${Math.floor(

        Math.random() * 10000

    )}`;

/*
|--------------------------------------------------------------------------
| Deep Clone
|--------------------------------------------------------------------------
*/

export const deepClone = (value) =>

    structuredClone(value);

/*
|--------------------------------------------------------------------------
| Group By
|--------------------------------------------------------------------------
*/

export const groupBy = (

    array,

    key

) =>

    array.reduce((groups, item) => {

        const value = item[key];

        groups[value] =

            groups[value] || [];

        groups[value].push(item);

        return groups;

    }, {});

/*
|--------------------------------------------------------------------------
| Sort By
|--------------------------------------------------------------------------
*/

export const sortBy = (

    array,

    key,

    order = "asc"

) => {

    return [...array].sort((a, b) => {

        if (order === "asc") {

            return a[key] > b[key]

                ? 1

                : -1;

        }

        return a[key] < b[key]

            ? 1

            : -1;

    });

};

/*
|--------------------------------------------------------------------------
| Unique
|--------------------------------------------------------------------------
*/

export const unique = (

    array,

    key

) =>

    [...new Map(

        array.map(

            item => [

                item[key],

                item

            ]

        )

    ).values()];

/*
|--------------------------------------------------------------------------
| Random Item
|--------------------------------------------------------------------------
*/

export const randomItem = (

    array = []

) =>

    array[

        Math.floor(

            Math.random() *

            array.length

        )

    ];

/*
|--------------------------------------------------------------------------
| Chunk Array
|--------------------------------------------------------------------------
*/

export const chunk = (

    array,

    size

) => {

    const chunks = [];

    for (

        let i = 0;

        i < array.length;

        i += size

    ) {

        chunks.push(

            array.slice(

                i,

                i + size

            )

        );

    }

    return chunks;

};

/*
|--------------------------------------------------------------------------
| Remove Empty Fields
|--------------------------------------------------------------------------
*/

export const removeEmpty = (obj) =>

    Object.fromEntries(

        Object.entries(obj)

            .filter(

                ([, value]) =>

                    value !== null &&

                    value !== undefined &&

                    value !== ""

            )

    );

/*
|--------------------------------------------------------------------------
| Is Empty
|--------------------------------------------------------------------------
*/

export const isEmpty = (value) => {

    if (value == null) {

        return true;

    }

    if (Array.isArray(value)) {

        return value.length === 0;

    }

    if (typeof value === "object") {

        return Object.keys(value).length === 0;

    }

    return String(value).trim() === "";

};

/*
|--------------------------------------------------------------------------
| Range
|--------------------------------------------------------------------------
*/

export const range = (

    start,

    end

) =>

    Array.from(

        {

            length:

                end -

                start +

                1

        },

        (_, index) =>

            start + index

    );