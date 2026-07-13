import { createSelector } from "@reduxjs/toolkit";

/*
|--------------------------------------------------------------------------
| Base Selector
|--------------------------------------------------------------------------
*/

const selectWishlistState = (state) => state.wishlist;

/*
|--------------------------------------------------------------------------
| Basic Selectors
|--------------------------------------------------------------------------
*/

export const selectWishlistItems = (state) =>
  selectWishlistState(state).items;

export const selectSavedItems = (state) =>
  selectWishlistState(state).saveForLater;

export const selectWishlistLoading = (state) =>
  selectWishlistState(state).loading;

export const selectWishlistError = (state) =>
  selectWishlistState(state).error;

/*
|--------------------------------------------------------------------------
| Derived Selectors
|--------------------------------------------------------------------------
*/

/**
 * Wishlist count
 */
export const selectWishlistCount = createSelector(
  [selectWishlistItems],
  (items) => items.length
);

/**
 * Save For Later count
 */
export const selectSavedItemsCount = createSelector(
  [selectSavedItems],
  (items) => items.length
);

/**
 * Total tracked products
 */
export const selectTrackedProducts = createSelector(
  [selectWishlistItems, selectSavedItems],
  (wishlist, saved) => wishlist.length + saved.length
);

/**
 * Is Product In Wishlist
 */
export const selectIsInWishlist = (
  productId,
  sellerId,
  variantId
) =>
  createSelector(
    [selectWishlistItems],
    (items) =>
      items.some(
        (item) =>
          item.productId === productId &&
          item.sellerId === sellerId &&
          item.variant?.id === variantId
      )
  );

/**
 * Find Wishlist Item
 */
export const selectWishlistItem = (
  productId,
  sellerId,
  variantId
) =>
  createSelector(
    [selectWishlistItems],
    (items) =>
      items.find(
        (item) =>
          item.productId === productId &&
          item.sellerId === sellerId &&
          item.variant?.id === variantId
      )
  );

/**
 * Products with price alerts enabled
 */
export const selectPriceAlertItems = createSelector(
  [selectWishlistItems],
  (items) =>
    items.filter(
      (item) => item.notifyPriceDrop
    )
);

/**
 * Products with stock alerts enabled
 */
export const selectStockAlertItems = createSelector(
  [selectWishlistItems],
  (items) =>
    items.filter(
      (item) => item.notifyStock
    )
);

/**
 * Wishlist grouped by shop
 */
export const selectWishlistByShop = createSelector(
  [selectWishlistItems],
  (items) => {
    const grouped = {};

    items.forEach((item) => {
      if (!grouped[item.shopId]) {
        grouped[item.shopId] = {
          shopId: item.shopId,
          shopName: item.shopName,
          items: [],
        };
      }

      grouped[item.shopId].items.push(item);
    });

    return Object.values(grouped);
  }
);

/**
 * Wishlist Summary
 */
export const selectWishlistSummary = createSelector(
  [
    selectWishlistCount,
    selectSavedItemsCount,
    selectTrackedProducts,
  ],
  (
    wishlistCount,
    savedCount,
    trackedProducts
  ) => ({
    wishlistCount,
    savedCount,
    trackedProducts,
  })
);