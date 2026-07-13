import { createSelector } from "@reduxjs/toolkit";

/*
|--------------------------------------------------------------------------
| Base Selector
|--------------------------------------------------------------------------
*/

const selectCartState = (state) => state.cart;

/*
|--------------------------------------------------------------------------
| Basic Selectors
|--------------------------------------------------------------------------
*/

export const selectShops = (state) =>
  selectCartState(state).shops;

export const selectSubtotal = (state) =>
  selectCartState(state).subtotal;

export const selectTaxes = (state) =>
  selectCartState(state).taxes;

export const selectShippingFee = (state) =>
  selectCartState(state).shippingFee;

export const selectDiscount = (state) =>
  selectCartState(state).discount;

export const selectCoupon = (state) =>
  selectCartState(state).coupon;

export const selectGrandTotal = (state) =>
  selectCartState(state).grandTotal;

export const selectTotalItems = (state) =>
  selectCartState(state).totalItems;

export const selectCartLoading = (state) =>
  selectCartState(state).loading;

export const selectCartError = (state) =>
  selectCartState(state).error;

/*
|--------------------------------------------------------------------------
| Derived Selectors
|--------------------------------------------------------------------------
*/

/**
 * Number of shops in the cart
 */
export const selectShopCount = createSelector(
  [selectShops],
  (shops) => shops.length
);

/**
 * Flatten all cart items
 */
export const selectCartItems = createSelector(
  [selectShops],
  (shops) => shops.flatMap((shop) => shop.items)
);

/**
 * Total number of unique cart items
 */
export const selectUniqueItemCount = createSelector(
  [selectCartItems],
  (items) => items.length
);

/**
 * Check if the cart is empty
 */
export const selectIsCartEmpty = createSelector(
  [selectCartItems],
  (items) => items.length === 0
);

/**
 * Find a shop by ID
 */
export const selectShopById = (shopId) =>
  createSelector([selectShops], (shops) =>
    shops.find((shop) => shop.shopId === shopId)
  );

/**
 * Get all items for a shop
 */
export const selectItemsByShop = (shopId) =>
  createSelector([selectShops], (shops) => {
    const shop = shops.find((s) => s.shopId === shopId);

    return shop ? shop.items : [];
  });

/**
 * Shop subtotal
 */
export const selectShopSubtotal = (shopId) =>
  createSelector([selectShops], (shops) => {
    const shop = shops.find((s) => s.shopId === shopId);

    return shop ? shop.subtotal : 0;
  });

/**
 * Find a cart item by its ID
 */
export const selectCartItemById = (cartItemId) =>
  createSelector([selectCartItems], (items) =>
    items.find((item) => item.cartItemId === cartItemId)
  );

/**
 * Check if a product is already in the cart
 */
export const selectIsProductInCart = (
  productId,
  sellerId,
  variantId
) =>
  createSelector([selectCartItems], (items) =>
    items.some(
      (item) =>
        item.productId === productId &&
        item.sellerId === sellerId &&
        item.variant?.id === variantId
    )
  );

/**
 * Total quantity of a specific product
 */
export const selectProductQuantity = (
  productId,
  sellerId,
  variantId
) =>
  createSelector([selectCartItems], (items) => {
    const item = items.find(
      (cartItem) =>
        cartItem.productId === productId &&
        cartItem.sellerId === sellerId &&
        cartItem.variant?.id === variantId
    );

    return item ? item.quantity : 0;
  });

/**
 * Cart summary
 */
export const selectCartSummary = createSelector(
  [
    selectSubtotal,
    selectTaxes,
    selectShippingFee,
    selectDiscount,
    selectGrandTotal,
    selectTotalItems,
    selectShopCount,
  ],
  (
    subtotal,
    taxes,
    shippingFee,
    discount,
    grandTotal,
    totalItems,
    shopCount
  ) => ({
    subtotal,
    taxes,
    shippingFee,
    discount,
    grandTotal,
    totalItems,
    shopCount,
  })
);