/*
|--------------------------------------------------------------------------
| Search
|--------------------------------------------------------------------------
*/

/**
 * Search products by keyword.
 */
export const searchProducts = (
    products = [],
    keyword = ""
) => {

    if (!keyword.trim()) {

        return products;

    }

    const query = keyword.toLowerCase();

    return products.filter(product =>

        product.name?.toLowerCase().includes(query) ||

        product.brand?.toLowerCase().includes(query) ||

        product.category?.toLowerCase().includes(query) ||

        product.description?.toLowerCase().includes(query)

    );

};

/*
|--------------------------------------------------------------------------
| Category Filter
|--------------------------------------------------------------------------
*/

export const filterByCategory = (
    products = [],
    category
) => {

    if (!category) {

        return products;

    }

    return products.filter(

        product =>

            product.category === category

    );

};

/*
|--------------------------------------------------------------------------
| Brand Filter
|--------------------------------------------------------------------------
*/

export const filterByBrand = (
    products = [],
    brand
) => {

    if (!brand) {

        return products;

    }

    return products.filter(

        product =>

            product.brand === brand

    );

};

/*
|--------------------------------------------------------------------------
| Price Range
|--------------------------------------------------------------------------
*/

export const filterByPriceRange = (
    products = [],
    min = 0,
    max = Infinity
) => {

    return products.filter(product =>

        Number(product.price) >= min &&

        Number(product.price) <= max

    );

};

/*
|--------------------------------------------------------------------------
| Rating
|--------------------------------------------------------------------------
*/

export const filterByRating = (
    products = [],
    rating = 0
) => {

    return products.filter(

        product =>

            Number(product.rating || 0) >= rating

    );

};

/*
|--------------------------------------------------------------------------
| Availability
|--------------------------------------------------------------------------
*/

export const filterAvailableProducts = (
    products = []
) => {

    return products.filter(

        product =>

            Number(product.stock || 0) > 0

    );

};

/*
|--------------------------------------------------------------------------
| Discount
|--------------------------------------------------------------------------
*/

export const getDiscountPercentage = (
    originalPrice,
    sellingPrice
) => {

    if (

        originalPrice <= 0

    ) {

        return 0;

    }

    return Math.round(

        (

            (originalPrice - sellingPrice)

            /

            originalPrice

        ) * 100

    );

};

/*
|--------------------------------------------------------------------------
| Sorting
|--------------------------------------------------------------------------
*/

export const sortProducts = (
    products = [],
    sortBy = "name"
) => {

    const sorted = [...products];

    switch (sortBy) {

        case "price-low":

            return sorted.sort(

                (a, b) =>

                    a.price - b.price

            );

        case "price-high":

            return sorted.sort(

                (a, b) =>

                    b.price - a.price

            );

        case "rating":

            return sorted.sort(

                (a, b) =>

                    b.rating - a.rating

            );

        case "newest":

            return sorted.sort(

                (a, b) =>

                    new Date(b.createdAt) -

                    new Date(a.createdAt)

            );

        case "alphabetical":

            return sorted.sort(

                (a, b) =>

                    a.name.localeCompare(b.name)

            );

        default:

            return sorted;

    }

};

/*
|--------------------------------------------------------------------------
| Related Products
|--------------------------------------------------------------------------
*/

export const getRelatedProducts = (
    product,
    products = [],
    limit = 6
) => {

    return products

        .filter(item =>

            item.id !== product.id &&

            item.category === product.category

        )

        .slice(0, limit);

};

/*
|--------------------------------------------------------------------------
| Featured Products
|--------------------------------------------------------------------------
*/

export const getFeaturedProducts = (
    products = [],
    limit = 8
) => {

    return products

        .filter(

            product =>

                product.featured

        )

        .slice(0, limit);

};

/*
|--------------------------------------------------------------------------
| New Arrivals
|--------------------------------------------------------------------------
*/

export const getNewArrivals = (
    products = [],
    limit = 8
) => {

    return [...products]

        .sort(

            (a, b) =>

                new Date(b.createdAt) -

                new Date(a.createdAt)

        )

        .slice(0, limit);

};

/*
|--------------------------------------------------------------------------
| Recommendations
|--------------------------------------------------------------------------
*/

export const getRecommendedProducts = (
    products = [],
    limit = 10
) => {

    return [...products]

        .sort(

            (a, b) =>

                (b.rating || 0) -

                (a.rating || 0)

        )

        .slice(0, limit);

};

/*
|--------------------------------------------------------------------------
| Product Summary
|--------------------------------------------------------------------------
*/

export const buildProductSummary = (
    products = []
) => {

    return {

        totalProducts:

            products.length,

        availableProducts:

            filterAvailableProducts(products).length,

        featuredProducts:

            getFeaturedProducts(products).length,

        averagePrice:

            products.length

                ? products.reduce(

                    (sum, product) =>

                        sum +

                        Number(product.price || 0),

                    0

                ) / products.length

                : 0

    };

};