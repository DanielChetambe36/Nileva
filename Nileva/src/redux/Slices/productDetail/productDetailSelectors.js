import { createSelector } from "@reduxjs/toolkit";

/*
|--------------------------------------------------------------------------
| Base Selector
|--------------------------------------------------------------------------
*/

const selectProductDetailState = (state) => state.productDetail;

/*
|--------------------------------------------------------------------------
| Product
|--------------------------------------------------------------------------
*/

export const selectSelectedProduct = (state) =>
  selectProductDetailState(state).selectedProduct;

export const selectProductImages = (state) =>
  selectProductDetailState(state).images;

/*
|--------------------------------------------------------------------------
| Variants
|--------------------------------------------------------------------------
*/

export const selectVariants = (state) =>
  selectProductDetailState(state).variants;

export const selectSelectedVariant = (state) =>
  selectProductDetailState(state).selectedVariant;

/*
|--------------------------------------------------------------------------
| Quantity
|--------------------------------------------------------------------------
*/

export const selectSelectedQuantity = (state) =>
  selectProductDetailState(state).selectedQuantity;

/*
|--------------------------------------------------------------------------
| Stock
|--------------------------------------------------------------------------
*/

export const selectStock = (state) =>
  selectProductDetailState(state).stock;

/*
|--------------------------------------------------------------------------
| Reviews
|--------------------------------------------------------------------------
*/

export const selectReviews = (state) =>
  selectProductDetailState(state).reviews;

export const selectRatings = (state) =>
  selectProductDetailState(state).ratings;

/*
|--------------------------------------------------------------------------
| Sellers
|--------------------------------------------------------------------------
*/

export const selectSellers = (state) =>
  selectProductDetailState(state).sellers;

export const selectSelectedSeller = (state) =>
  selectProductDetailState(state).selectedSeller;

/*
|--------------------------------------------------------------------------
| Related Products
|--------------------------------------------------------------------------
*/

export const selectRelatedProducts = (state) =>
  selectProductDetailState(state).relatedProducts;

export const selectFrequentlyBoughtTogether = (state) =>
  selectProductDetailState(state).frequentlyBoughtTogether;

export const selectRecommendedProducts = (state) =>
  selectProductDetailState(state).recommendedProducts;

/*
|--------------------------------------------------------------------------
| Loading
|--------------------------------------------------------------------------
*/

export const selectProductLoading = (state) =>
  selectProductDetailState(state).loading.product;

export const selectReviewsLoading = (state) =>
  selectProductDetailState(state).loading.reviews;

export const selectSellerLoading = (state) =>
  selectProductDetailState(state).loading.sellers;

/*
|--------------------------------------------------------------------------
| Errors
|--------------------------------------------------------------------------
*/

export const selectProductError = (state) =>
  selectProductDetailState(state).error.product;

export const selectReviewError = (state) =>
  selectProductDetailState(state).error.reviews;

export const selectSellerError = (state) =>
  selectProductDetailState(state).error.sellers;

/*
|--------------------------------------------------------------------------
| Derived Selectors
|--------------------------------------------------------------------------
*/

/**
 * Is the selected product in stock?
 */
export const selectIsInStock = createSelector(
  [selectStock],
  (stock) => stock.available > 0
);

/**
 * Current available quantity
 */
export const selectAvailableQuantity = createSelector(
  [selectStock],
  (stock) => stock.available
);

/**
 * Average rating
 */
export const selectAverageRating = createSelector(
  [selectRatings],
  (ratings) => ratings.average
);

/**
 * Total reviews
 */
export const selectTotalReviews = createSelector(
  [selectRatings],
  (ratings) => ratings.totalReviews
);

/**
 * Best priced seller
 */
export const selectBestPriceSeller = createSelector(
  [selectSellers],
  (sellers) => {
    if (!sellers.length) return null;

    return sellers.reduce((best, seller) =>
      seller.price < best.price ? seller : best
    );
  }
);

/**
 * Highest rated seller
 */
export const selectTopRatedSeller = createSelector(
  [selectSellers],
  (sellers) => {
    if (!sellers.length) return null;

    return sellers.reduce((best, seller) =>
      seller.rating > best.rating ? seller : best
    );
  }
);

/**
 * Sellers with available stock
 */
export const selectAvailableSellers = createSelector(
  [selectSellers],
  (sellers) =>
    sellers.filter((seller) => seller.stock > 0)
);

/**
 * Total number of sellers
 */
export const selectSellerCount = createSelector(
  [selectSellers],
  (sellers) => sellers.length
);