/*
|--------------------------------------------------------------------------
| Required
|--------------------------------------------------------------------------
*/

/**
 * Check if value exists
 */
export const isRequired = (value) => {

    if (value === null || value === undefined) {

        return false;

    }

    return String(value).trim().length > 0;

};

/*
|--------------------------------------------------------------------------
| Email
|--------------------------------------------------------------------------
*/

export const isValidEmail = (email = "") => {

    const pattern =

        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return pattern.test(email);

};

/*
|--------------------------------------------------------------------------
| Phone Number
|--------------------------------------------------------------------------
*/

export const isValidPhone = (phone = "") => {

    const pattern =

        /^(\+254|254|0)?7\d{8}$/;

    return pattern.test(phone);

};

/*
|--------------------------------------------------------------------------
| Password
|--------------------------------------------------------------------------
*/

export const isValidPassword = (password = "") => {

    /*
        Minimum

        8 Characters

        Uppercase

        Lowercase

        Number

        Special Character
    */

    const pattern =

        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

    return pattern.test(password);

};

/*
|--------------------------------------------------------------------------
| Numbers
|--------------------------------------------------------------------------
*/

export const isPositiveNumber = (value) =>

    !isNaN(value) && Number(value) > 0;

export const isPositiveInteger = (value) =>

    Number.isInteger(Number(value)) &&

    Number(value) > 0;

/*
|--------------------------------------------------------------------------
| Price
|--------------------------------------------------------------------------
*/

export const isValidPrice = (price) =>

    isPositiveNumber(price);

/*
|--------------------------------------------------------------------------
| Quantity
|--------------------------------------------------------------------------
*/

export const isValidQuantity = (quantity) =>

    isPositiveInteger(quantity);

/*
|--------------------------------------------------------------------------
| URL
|--------------------------------------------------------------------------
*/

export const isValidURL = (url = "") => {

    try {

        new URL(url);

        return true;

    }

    catch {

        return false;

    }

};

/*
|--------------------------------------------------------------------------
| Image
|--------------------------------------------------------------------------
*/

export const isValidImage = (file) => {

    if (!file) {

        return false;

    }

    const allowed = [

        "image/jpeg",

        "image/png",

        "image/webp"

    ];

    return allowed.includes(file.type);

};

/*
|--------------------------------------------------------------------------
| File Size
|--------------------------------------------------------------------------
*/

export const isValidFileSize = (

    file,

    maxMB = 5

) => {

    if (!file) {

        return false;

    }

    return (

        file.size <=

        maxMB *

        1024 *

        1024

    );

};

/*
|--------------------------------------------------------------------------
| Product
|--------------------------------------------------------------------------
*/

export const validateProduct = (product = {}) => {

    const errors = {};

    if (!isRequired(product.name)) {

        errors.name =

            "Product name is required.";

    }

    if (!isValidPrice(product.price)) {

        errors.price =

            "Enter a valid price.";

    }

    if (!isValidQuantity(product.stock)) {

        errors.stock =

            "Enter a valid stock quantity.";

    }

    if (!isRequired(product.category)) {

        errors.category =

            "Category is required.";

    }

    return {

        isValid:

            Object.keys(errors).length === 0,

        errors

    };

};

/*
|--------------------------------------------------------------------------
| Shop
|--------------------------------------------------------------------------
*/

export const validateShop = (shop = {}) => {

    const errors = {};

    if (!isRequired(shop.name)) {

        errors.name =

            "Shop name is required.";

    }

    if (!isRequired(shop.location)) {

        errors.location =

            "Location is required.";

    }

    if (!isValidPhone(shop.phone)) {

        errors.phone =

            "Invalid phone number.";

    }

    return {

        isValid:

            Object.keys(errors).length === 0,

        errors

    };

};

/*
|--------------------------------------------------------------------------
| User Registration
|--------------------------------------------------------------------------
*/

export const validateRegistration = (user = {}) => {

    const errors = {};

    if (!isRequired(user.firstName)) {

        errors.firstName =

            "First name is required.";

    }

    if (!isRequired(user.lastName)) {

        errors.lastName =

            "Last name is required.";

    }

    if (!isValidEmail(user.email)) {

        errors.email =

            "Invalid email address.";

    }

    if (!isValidPhone(user.phone)) {

        errors.phone =

            "Invalid phone number.";

    }

    if (!isValidPassword(user.password)) {

        errors.password =

            "Password does not meet requirements.";

    }

    return {

        isValid:

            Object.keys(errors).length === 0,

        errors

    };

};