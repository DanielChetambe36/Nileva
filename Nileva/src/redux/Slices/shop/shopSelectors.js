/*
|--------------------------------------------------------------------------
| Basic Selectors
|--------------------------------------------------------------------------
*/

export const selectShops = ( state ) => state.shops.shops;

export const selectNearbyShops = ( state ) => state.shops.nearbyShops;

export const selectSearchResults = ( state ) => state.shops.searchResults;

export const selectSelectedShop = ( state ) => state.shops.selectedShop;

export const selectShopProducts = ( state ) => state.shops.shopProducts;

/* Loading Selectors */

export const selectShopsLoading = ( state ) => state.shops.loading;

export const selectNearbyShopsLoading = ( state ) => state.shops.nearbyLoading;

export const selectShopSearchLoading = ( state ) => state.shops.searchLoading;

export const selectShopProductsLoading = ( state ) => state.shops.productsLoading;

/* Error Selectors */

export const selectShopError = ( state ) => state.shops.error;

export const selectSelectedShopError = ( state ) => state.shops.selectedShopError;

export const selectShopProductsError = ( state ) => state.shops.productsError;

/* Filter Selectors */

export const selectShopFilters = ( state ) => state.shops.filters;

/*
|--------------------------------------------------------------------------
| Pagination
|--------------------------------------------------------------------------
*/

export const selectShopPagination = ( state ) => state.shops.pagination;

/*
|--------------------------------------------------------------------------
| Derived Selectors
|--------------------------------------------------------------------------
*/

export const selectShopCount = ( state ) => state.shops.shops.length;

export const selectNearbyShopCount = ( state ) => state.shops.nearbyShops.length;