/*
|--------------------------------------------------------------------------
| Root
|--------------------------------------------------------------------------
*/

export const selectPromotionState = (state) => state.promotion;

/*
|--------------------------------------------------------------------------
| Collections
|--------------------------------------------------------------------------
*/

export const selectPromotions = (state) =>
    state.promotion.promotions;

export const selectActivePromotions = (state) =>
    state.promotion.activePromotions;

export const selectFeaturedPromotions = (state) =>
    state.promotion.featuredPromotions;

export const selectProductPromotions = (state) =>
    state.promotion.productPromotions;

export const selectShopPromotions = (state) =>
    state.promotion.shopPromotions;

export const selectSearchResults = (state) =>
    state.promotion.searchResults;

export const selectCategoryPromotions = (state) =>
    state.promotion.categoryPromotions;

export const selectExpiringPromotions = (state) =>
    state.promotion.expiringPromotions;

/*
|--------------------------------------------------------------------------
| Single Promotion
|--------------------------------------------------------------------------
*/

export const selectPromotion = (state) =>
    state.promotion.promotion;

/*
|--------------------------------------------------------------------------
| UI State
|--------------------------------------------------------------------------
*/

export const selectPromotionLoading = (state) =>
    state.promotion.loading;

export const selectPromotionSuccess = (state) =>
    state.promotion.success;

export const selectPromotionError = (state) =>
    state.promotion.error;

/*
|--------------------------------------------------------------------------
| Metadata
|--------------------------------------------------------------------------
*/

export const selectPromotionPagination = (state) =>
    state.promotion.pagination;

export const selectPromotionFilters = (state) =>
    state.promotion.filters;