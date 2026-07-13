import { createSelector } from "@reduxjs/toolkit";

/*
|--------------------------------------------------------------------------
| Base Selector
|--------------------------------------------------------------------------
*/

const selectProductState = (state) => state.product;

/*
|--------------------------------------------------------------------------
| Basic Selectors
|--------------------------------------------------------------------------
*/

export const selectProducts = (state) =>
  selectProductState(state).products;

export const selectFeaturedProducts = (state) =>
  selectProductState(state).featuredProducts;

export const selectTrendingProducts = (state) =>
  selectProductState(state).trendingProducts;

export const selectRecommendedProducts = (state) =>
  selectProductState(state).recommendedProducts;

export const selectRecentlyViewed = (state) =>
  selectProductState(state).recentlyViewed;

export const selectCategories = (state) =>
  selectProductState(state).categories;

export const selectBrands = (state) =>
  selectProductState(state).brands;

export const selectSearch = (state) =>
  selectProductState(state).search;

export const selectFilters = (state) =>
  selectProductState(state).filters;

export const selectSorting = (state) =>
  selectProductState(state).sorting;

export const selectPagination = (state) =>
  selectProductState(state).pagination;

export const selectLoading = (state) =>
  selectProductState(state).loading;

export const selectError = (state) =>
  selectProductState(state).error;

/*
|--------------------------------------------------------------------------
| Filtered Products
|--------------------------------------------------------------------------
*/

export const selectFilteredProducts = createSelector(
  [
    selectProducts,
    selectSearch,
    selectFilters,
  ],
  (products, search, filters) => {
    return products.filter((product) => {
      const matchesSearch =
        search === "" ||
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.brand?.toLowerCase().includes(search.toLowerCase()) ||
        product.category?.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        !filters.category ||
        product.category === filters.category;

      const matchesBrand =
        !filters.brand ||
        product.brand === filters.brand;

      const matchesPrice =
        product.price >= filters.minPrice &&
        product.price <= filters.maxPrice;

      const matchesRating =
        product.rating >= filters.rating;

      const matchesAvailability =
        filters.availability === "all" ||
        product.availability === filters.availability;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesBrand &&
        matchesPrice &&
        matchesRating &&
        matchesAvailability
      );
    });
  }
);

/*
|--------------------------------------------------------------------------
| Sorted Products
|--------------------------------------------------------------------------
*/

export const selectSortedProducts = createSelector(
  [
    selectFilteredProducts,
    selectSorting,
  ],
  (products, sorting) => {
    const sorted = [...products];

    sorted.sort((a, b) => {
      switch (sorting.field) {
        case "price":
          return sorting.direction === "asc"
            ? a.price - b.price
            : b.price - a.price;

        case "rating":
          return sorting.direction === "asc"
            ? a.rating - b.rating
            : b.rating - a.rating;

        case "name":
          return sorting.direction === "asc"
            ? a.name.localeCompare(b.name)
            : b.name.localeCompare(a.name);

        default:
          return 0;
      }
    });

    return sorted;
  }
);

/*
|--------------------------------------------------------------------------
| Paginated Products
|--------------------------------------------------------------------------
*/

export const selectPaginatedProducts = createSelector(
  [
    selectSortedProducts,
    selectPagination,
  ],
  (products, pagination) => {
    const start =
      (pagination.currentPage - 1) * pagination.pageSize;

    const end = start + pagination.pageSize;

    return products.slice(start, end);
  }
);

/*
|--------------------------------------------------------------------------
| Product Count
|--------------------------------------------------------------------------
*/

export const selectProductCount = createSelector(
  [selectFilteredProducts],
  (products) => products.length
);

/*
|--------------------------------------------------------------------------
| Available Categories
|--------------------------------------------------------------------------
*/

export const selectAvailableCategories = createSelector(
  [selectProducts],
  (products) => [
    ...new Set(products.map((p) => p.category)),
  ]
);

/*
|--------------------------------------------------------------------------
| Available Brands
|--------------------------------------------------------------------------
*/

export const selectAvailableBrands = createSelector(
  [selectProducts],
  (products) => [
    ...new Set(products.map((p) => p.brand)),
  ]
);