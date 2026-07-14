/*
|--------------------------------------------------------------------------
| Currency
|--------------------------------------------------------------------------
*/

/**
 * Format currency
 */
export const formatCurrency = (
    amount,
    currency = "KES",
    locale = "en-KE"
) => {

    if (amount == null || isNaN(amount)) {

        return "-";

    }

    return new Intl.NumberFormat(locale, {

        style: "currency",

        currency

    }).format(amount);

};

/*
|--------------------------------------------------------------------------
| Numbers
|--------------------------------------------------------------------------
*/

/**
 * Format number with commas
 */
export const formatNumber = (number) => {

    if (number == null || isNaN(number)) {

        return "-";

    }

    return new Intl.NumberFormat().format(number);

};

/**
 * Format percentage
 */
export const formatPercentage = (value) => {

    if (value == null || isNaN(value)) {

        return "-";

    }

    return `${value}%`;

};

/*
|--------------------------------------------------------------------------
| Dates
|--------------------------------------------------------------------------
*/

/**
 * Format date
 */
export const formatDate = (
    date,
    locale = "en-KE"
) => {

    if (!date) {

        return "-";

    }

    return new Date(date).toLocaleDateString(locale);

};

/**
 * Format date and time
 */
export const formatDateTime = (
    date,
    locale = "en-KE"
) => {

    if (!date) {

        return "-";

    }

    return new Date(date).toLocaleString(locale);

};

/**
 * Format time only
 */
export const formatTime = (
    date,
    locale = "en-KE"
) => {

    if (!date) {

        return "-";

    }

    return new Date(date).toLocaleTimeString(locale);

};

/*
|--------------------------------------------------------------------------
| Text
|--------------------------------------------------------------------------
*/

/**
 * Capitalize first letter
 */
export const capitalize = (text = "") =>

    text.charAt(0).toUpperCase() +

    text.slice(1);

/**
 * Convert to title case
 */
export const titleCase = (text = "") =>

    text

        .toLowerCase()

        .split(" ")

        .map(

            word =>

                capitalize(word)

        )

        .join(" ");

/**
 * Truncate text
 */
export const truncateText = (

    text = "",

    length = 60

) => {

    if (text.length <= length) {

        return text;

    }

    return `${text.substring(0, length)}...`;

};

/*
|--------------------------------------------------------------------------
| Rating
|--------------------------------------------------------------------------
*/

/**
 * Format rating
 */
export const formatRating = (rating) => {

    if (rating == null || isNaN(rating)) {

        return "0.0";

    }

    return Number(rating).toFixed(1);

};

/*
|--------------------------------------------------------------------------
| Phone
|--------------------------------------------------------------------------
*/

/**
 * Format phone number
 */
export const formatPhone = (phone = "") => {

    if (phone.length !== 12) {

        return phone;

    }

    return `${phone.slice(0, 4)} ${phone.slice(4, 7)} ${phone.slice(7)}`;

};

/*
|--------------------------------------------------------------------------
| Stock
|--------------------------------------------------------------------------
*/

/**
 * Format stock quantity
 */
export const formatStock = (quantity) => {

    if (quantity <= 0) {

        return "Out of Stock";

    }

    if (quantity < 10) {

        return `${quantity} left`;

    }

    return `${quantity} in stock`;

};

/*
|--------------------------------------------------------------------------
| Order Number
|--------------------------------------------------------------------------
*/

/**
 * Format order number
 */
export const formatOrderNumber = (id) =>

    `ORD-${String(id).padStart(6, "0")}`;

/*
|--------------------------------------------------------------------------
| File Size
|--------------------------------------------------------------------------
*/

/**
 * Format bytes
 */
export const formatFileSize = (bytes) => {

    if (bytes === 0) {

        return "0 Bytes";

    }

    const units = [

        "Bytes",

        "KB",

        "MB",

        "GB",

        "TB"

    ];

    const index = Math.floor(

        Math.log(bytes) /

        Math.log(1024)

    );

    return `${(

        bytes /

        Math.pow(1024, index)

    ).toFixed(2)} ${units[index]}`;

};