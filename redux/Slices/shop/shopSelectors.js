/* Authentication Selectors */
export const selectIsShopAuthenticated = (state) =>
  state.shops.isAuthenticated;

export const selectShopAccessToken = (state) =>
  state.shops.accessToken;

export const selectShopRefreshToken = (state) =>
  state.shops.refreshToken;

export const selectShopAuthLoading = (state) =>
  state.shops.authLoading;

export const selectShopAuthError = (state) =>
  state.shops.authError;

/* Profile Selectors */
export const selectShopProfile = (state) =>
  state.shops.profile;

export const selectShopVerificationStatus = (state) =>
  state.shops.verificationStatus;

export const selectShopProfileLoading = (state) =>
  state.shops.profileLoading;

export const selectShopProfileError = (state) =>
  state.shops.profileError;

/* Shop Discovery Selectors */
export const selectShops = (state) =>
  state.shops.shops;

export const selectNearbyShops = (state) =>
  state.shops.nearbyShops;

export const selectSearchResults = (state) =>
  state.shops.searchResults;

export const selectSelectedShop = (state) =>
  state.shops.selectedShop;

export const selectShopProducts = (state) =>
  state.shops.shopProducts;

/* Loading Selectors */
export const selectShopsLoading = (state) =>
  state.shops.loading;

export const selectNearbyShopsLoading = (state) =>
  state.shops.nearbyLoading;

export const selectShopSearchLoading = (state) =>
  state.shops.searchLoading;

export const selectShopProductsLoading = (state) =>
  state.shops.productsLoading;

export const selectShopManagementLoading = (state) =>
  state.shops.managementLoading;

/* Error Selectors */
export const selectShopError = (state) =>
  state.shops.error;

export const selectSelectedShopError = (state) =>
  state.shops.selectedShopError;

export const selectShopProductsError = (state) =>
  state.shops.productsError;

/* Filter Selectors */
export const selectShopFilters = (state) =>
  state.shops.filters;

/* Pagination Selectors */
export const selectShopPagination = (state) =>
  state.shops.pagination;

/* Derived Selectors */
export const selectShopCount = (state) =>
  state.shops.shops.length;

export const selectNearbyShopCount = (state) =>
  state.shops.nearbyShops.length;

export const selectSearchResultCount = (state) =>
  state.shops.searchResults.length;

export const selectShopProductCount = (state) =>
  state.shops.shopProducts.length;

/* Computed Selectors */
export const selectHasSelectedShop = (state) =>
  state.shops.selectedShop !== null;

export const selectHasShopProducts = (state) =>
  state.shops.shopProducts.length > 0;

export const selectHasNearbyShops = (state) =>
  state.shops.nearbyShops.length > 0;

export const selectHasSearchResults = (state) =>
  state.shops.searchResults.length > 0;

export const selectHasShops = (state) =>
  state.shops.shops.length > 0;

export const selectIsShopVerified = (state) =>
  state.shops.verificationStatus === "VERIFIED";