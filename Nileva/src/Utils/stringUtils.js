/*
|--------------------------------------------------------------------------
| Capitalize
|--------------------------------------------------------------------------
*/

/**
 * Capitalize first letter
 */
export const capitalize = (text = "") => {

    if (!text) {

        return "";

    }

    return text.charAt(0).toUpperCase() +

        text.slice(1);

};

/*
|--------------------------------------------------------------------------
| Title Case
|--------------------------------------------------------------------------
*/

export const toTitleCase = (text = "") => {

    return text

        .toLowerCase()

        .split(" ")

        .map(capitalize)

        .join(" ");

};

/*
|--------------------------------------------------------------------------
| Slug
|--------------------------------------------------------------------------
*/

export const slugify = (text = "") => {

    return text

        .toLowerCase()

        .trim()

        .replace(/[^\w\s-]/g, "")

        .replace(/\s+/g, "-")

        .replace(/-+/g, "-");

};

/*
|--------------------------------------------------------------------------
| Truncate
|--------------------------------------------------------------------------
*/

export const truncate = (

    text = "",

    maxLength = 50

) => {

    if (

        text.length <= maxLength

    ) {

        return text;

    }

    return `${

        text.slice(

            0,

            maxLength

        )

    }...`;

};

/*
|--------------------------------------------------------------------------
| Initials
|--------------------------------------------------------------------------
*/

export const getInitials = (

    name = ""

) => {

    return name

        .trim()

        .split(" ")

        .map(word =>

            word[0]

        )

        .join("")

        .toUpperCase();

};

/*
|--------------------------------------------------------------------------
| Remove Extra Spaces
|--------------------------------------------------------------------------
*/

export const removeExtraSpaces = (

    text = ""

) =>

    text

        .replace(/\s+/g, " ")

        .trim();

/*
|--------------------------------------------------------------------------
| Contains
|--------------------------------------------------------------------------
*/

export const contains = (

    text = "",

    keyword = ""

) =>

    text

        .toLowerCase()

        .includes(

            keyword.toLowerCase()

        );

/*
|--------------------------------------------------------------------------
| Case
|--------------------------------------------------------------------------
*/

export const toCamelCase = (

    text = ""

) => {

    return text

        .toLowerCase()

        .replace(

            /[-_\s]+(.)?/g,

            (_, char) =>

                char

                    ? char.toUpperCase()

                    : ""

        );

};

export const toSnakeCase = (

    text = ""

) =>

    text

        .replace(

            /\s+/g,

            "_"

        )

        .toLowerCase();

export const toKebabCase = slugify;

/*
|--------------------------------------------------------------------------
| Reverse
|--------------------------------------------------------------------------
*/

export const reverseString = (

    text = ""

) =>

    text

        .split("")

        .reverse()

        .join("");

/*
|--------------------------------------------------------------------------
| Random String
|--------------------------------------------------------------------------
*/

export const randomString = (

    length = 10

) => {

    const chars =

        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    let result = "";

    for (

        let i = 0;

        i < length;

        i++

    ) {

        result +=

            chars.charAt(

                Math.floor(

                    Math.random() *

                    chars.length

                )

            );

    }

    return result;

};

/*
|--------------------------------------------------------------------------
| Normalize Search
|--------------------------------------------------------------------------
*/

export const normalizeSearch = (

    text = ""

) =>

    removeExtraSpaces(

        text.toLowerCase()

    );

/*
|--------------------------------------------------------------------------
| Summary
|--------------------------------------------------------------------------
*/

export const buildStringSummary = (

    text = ""

) => {

    return {

        length:

            text.length,

        words:

            text.trim()

                ? text.trim().split(/\s+/).length

                : 0,

        characters:

            text.replace(/\s/g, "").length,

        uppercase:

            text.toUpperCase(),

        lowercase:

            text.toLowerCase(),

        slug:

            slugify(text)

    };

};