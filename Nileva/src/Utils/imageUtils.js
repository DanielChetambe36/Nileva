/*
|--------------------------------------------------------------------------
| Default Images
|--------------------------------------------------------------------------
*/

export const DEFAULT_IMAGES = {

    PRODUCT: "/images/placeholders/product.png",

    SHOP: "/images/placeholders/shop.png",

    USER: "/images/placeholders/user.png",

    CATEGORY: "/images/placeholders/category.png",

    BRAND: "/images/placeholders/brand.png"

};

/*
|--------------------------------------------------------------------------
| Get Image
|--------------------------------------------------------------------------
*/

/**
 * Returns image if available,
 * otherwise returns placeholder.
 */
export const getImage = (

    image,

    fallback = DEFAULT_IMAGES.PRODUCT

) => {

    if (

        !image ||

        image.trim() === ""

    ) {

        return fallback;

    }

    return image;

};

/*
|--------------------------------------------------------------------------
| Normalize Image URL
|--------------------------------------------------------------------------
*/

/**
 * Convert relative image paths
 * into absolute URLs.
 */
export const normalizeImageUrl = (

    image,

    baseUrl = ""

) => {

    if (!image) {

        return "";

    }

    if (

        image.startsWith("http://") ||

        image.startsWith("https://")

    ) {

        return image;

    }

    return `${baseUrl}${image}`;

};

/*
|--------------------------------------------------------------------------
| Thumbnail
|--------------------------------------------------------------------------
*/

export const getThumbnail = (

    image,

    fallback = DEFAULT_IMAGES.PRODUCT

) =>

    getImage(image, fallback);

/*
|--------------------------------------------------------------------------
| Gallery
|--------------------------------------------------------------------------
*/

export const getGalleryImages = (

    images = [],

    fallback = DEFAULT_IMAGES.PRODUCT

) => {

    if (

        !images ||

        images.length === 0

    ) {

        return [fallback];

    }

    return images.map(

        image =>

            getImage(image, fallback)

    );

};

/*
|--------------------------------------------------------------------------
| Image Validation
|--------------------------------------------------------------------------
*/

const ALLOWED_TYPES = [

    "image/jpeg",

    "image/png",

    "image/webp",

    "image/gif"

];

export const isValidImageType = (

    file

) => {

    if (!file) {

        return false;

    }

    return ALLOWED_TYPES.includes(file.type);

};

/*
|--------------------------------------------------------------------------
| Image Size
|--------------------------------------------------------------------------
*/

export const isValidImageSize = (

    file,

    maxSizeMB = 5

) => {

    if (!file) {

        return false;

    }

    const maxBytes =

        maxSizeMB *

        1024 *

        1024;

    return file.size <= maxBytes;

};

/*
|--------------------------------------------------------------------------
| Validate Upload
|--------------------------------------------------------------------------
*/

export const validateImageUpload = (

    file

) => {

    return {

        validType:

            isValidImageType(file),

        validSize:

            isValidImageSize(file),

        valid:

            isValidImageType(file) &&

            isValidImageSize(file)

    };

};

/*
|--------------------------------------------------------------------------
| File Extension
|--------------------------------------------------------------------------
*/

export const getImageExtension = (

    filename = ""

) => {

    return filename

        .split(".")

        .pop()

        .toLowerCase();

};

/*
|--------------------------------------------------------------------------
| File Name
|--------------------------------------------------------------------------
*/

export const getImageName = (

    path = ""

) => {

    return path

        .split("/")

        .pop();

};

/*
|--------------------------------------------------------------------------
| Summary
|--------------------------------------------------------------------------
*/

export const buildImageSummary = (

    images = []

) => {

    return {

        totalImages:

            images.length,

        validImages:

            images.filter(Boolean).length,

        missingImages:

            images.filter(

                image => !image

            ).length

    };

};