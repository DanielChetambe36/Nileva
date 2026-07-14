/*
|--------------------------------------------------------------------------
| Storage Utility
|--------------------------------------------------------------------------
|
| Wrapper around browser localStorage and sessionStorage.
|
*/

/**
 * Save data to localStorage
 */
const save = (key, value) => {

    try {

        localStorage.setItem(

            key,

            JSON.stringify(value)

        );

        return true;

    } catch (error) {

        console.error(

            "Storage Save Error:",

            error

        );

        return false;

    }

};

/**
 * Load data from localStorage
 */
const load = (key, defaultValue = null) => {

    try {

        const value = localStorage.getItem(key);

        if (!value) {

            return defaultValue;

        }

        return JSON.parse(value);

    } catch (error) {

        console.error(

            "Storage Load Error:",

            error

        );

        return defaultValue;

    }

};

/**
 * Remove one key
 */
const remove = (key) => {

    try {

        localStorage.removeItem(key);

    } catch (error) {

        console.error(

            "Storage Remove Error:",

            error

        );

    }

};

/**
 * Clear all storage
 */
const clear = () => {

    try {

        localStorage.clear();

    } catch (error) {

        console.error(

            "Storage Clear Error:",

            error

        );

    }

};

/**
 * Check if key exists
 */
const has = (key) =>

    localStorage.getItem(key) !== null;

/**
 * Save to sessionStorage
 */
const saveSession = (key, value) => {

    try {

        sessionStorage.setItem(

            key,

            JSON.stringify(value)

        );

    } catch (error) {

        console.error(

            "Session Save Error:",

            error

        );

    }

};

/**
 * Load from sessionStorage
 */
const loadSession = (

    key,

    defaultValue = null

) => {

    try {

        const value = sessionStorage.getItem(key);

        if (!value) {

            return defaultValue;

        }

        return JSON.parse(value);

    } catch (error) {

        console.error(

            "Session Load Error:",

            error

        );

        return defaultValue;

    }

};

/**
 * Remove session item
 */
const removeSession = (key) => {

    try {

        sessionStorage.removeItem(key);

    } catch (error) {

        console.error(

            "Session Remove Error:",

            error

        );

    }

};

/**
 * Clear session storage
 */
const clearSession = () => {

    try {

        sessionStorage.clear();

    } catch (error) {

        console.error(

            "Session Clear Error:",

            error

        );

    }

};

const storage = {

    save,

    load,

    remove,

    clear,

    has,

    saveSession,

    loadSession,

    removeSession,

    clearSession

};

export default storage;