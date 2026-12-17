import { createSelector } from "@reduxjs/toolkit";

/*
|--------------------------------------------------------------------------
| Base Selector
|--------------------------------------------------------------------------
*/

const selectCartState = (state) => state.cart;

/*
|--------------------------------------------------------------------------
| Basic State
|--------------------------------------------------------------------------
*/

export const selectCart = selectCartState;

export const selectShops = (state) => selectCartState(state).shops ?? [];

export const selectSubtotal = (state) => selectCartState(state).subtotal ?? 0;

export const selectTaxes = (state) => selectCartState(state).taxes ?? 0;

export const selectShippingFee = (state) =>
  selectCartState(state).shippingFee ?? 0;

export const selectDiscount = (state) =>
  selectCartState(state).discount ?? 0;

export const selectCoupon = (state) =>
  selectCartState(state).coupon;

export const selectGrandTotal = (state) =>
  selectCartState(state).grandTotal ?? 0;

export const selectTotalItems = (state) =>
  selectCartState(state).totalItems ?? 0;

export const selectCartLoading = (state) =>
  selectCartState(state).loading;

export const selectCartError = (state) =>
  selectCartState(state).error;

/*
|--------------------------------------------------------------------------
| Server State
|--------------------------------------------------------------------------
*/

export const selectLastSynced = (state) =>
  selectCartState(state).lastSynced;

export const selectSyncStatus = (state) =>
  selectCartState(state).syncStatus;

export const selectInventoryValidated = (state) =>
  selectCartState(state).inventoryValidated;

export const selectShippingEstimate = (state) =>
  selectCartState(state).shippingEstimate;

/*
|--------------------------------------------------------------------------
| Derived Collections
|--------------------------------------------------------------------------
*/

export const selectShopCount = createSelector(
  [selectShops],
  (shops) => shops.length
);

export const selectCartItems = createSelector(
  [selectShops],
  (shops) =>
    shops.flatMap((shop) => shop.items ?? [])
);

export const selectUniqueItemCount = createSelector(
  [selectCartItems],
  (items) => items.length
);

export const selectTotalQuantity = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce(
      (sum, item) => sum + item.quantity,
      0
    )
);

export const selectIsCartEmpty = createSelector(
  [selectCartItems],
  (items) => items.length === 0
);

/*
|--------------------------------------------------------------------------
| Price Calculations
|--------------------------------------------------------------------------
*/

export const selectAverageItemPrice =
  createSelector(
    [selectCartItems],
    (items) => {
      if (!items.length) return 0;

      const total = items.reduce(
        (sum, item) =>
          sum + item.price * item.quantity,
        0
      );

      const qty = items.reduce(
        (sum, item) => sum + item.quantity,
        0
      );

      return qty ? total / qty : 0;
    }
  );

export const selectSavings = createSelector(
  [selectDiscount],
  (discount) => discount
);

/*
|--------------------------------------------------------------------------
| Shop Helpers
|--------------------------------------------------------------------------
*/

export const selectShopById = (shopId) =>
  createSelector(
    [selectShops],
    (shops) =>
      shops.find(
        (shop) => shop.shopId === shopId
      )
  );

export const selectItemsByShop = (shopId) =>
  createSelector(
    [selectShopById(shopId)],
    (shop) => shop?.items ?? []
  );

export const selectShopSubtotal = (shopId) =>
  createSelector(
    [selectShopById(shopId)],
    (shop) => shop?.subtotal ?? 0
  );

export const selectShopItemCount = (shopId) =>
  createSelector(
    [selectItemsByShop(shopId)],
    (items) =>
      items.reduce(
        (sum, item) => sum + item.quantity,
        0
      )
  );

/*
|--------------------------------------------------------------------------
| Item Helpers
|--------------------------------------------------------------------------
*/

export const selectCartItemById =
  (cartItemId) =>
    createSelector(
      [selectCartItems],
      (items) =>
        items.find(
          (item) =>
            item.cartItemId === cartItemId
        )
    );

export const selectIsProductInCart =
  (productId, sellerId, variantId) =>
    createSelector(
      [selectCartItems],
      (items) =>
        items.some(
          (item) =>
            item.productId === productId &&
            item.sellerId === sellerId &&
            item.variant?.id === variantId
        )
    );

export const selectProductQuantity =
  (productId, sellerId, variantId) =>
    createSelector(
      [selectCartItems],
      (items) => {
        const item = items.find(
          (cartItem) =>
            cartItem.productId === productId &&
            cartItem.sellerId === sellerId &&
            cartItem.variant?.id === variantId
        );

        return item?.quantity ?? 0;
      }
    );

/*
|--------------------------------------------------------------------------
| Analytics
|--------------------------------------------------------------------------
*/

export const selectMostExpensiveItem =
  createSelector(
    [selectCartItems],
    (items) =>
      items.reduce(
        (max, item) =>
          !max ||
          item.price > max.price
            ? item
            : max,
        null
      )
  );

export const selectCartValue = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce(
      (sum, item) =>
        sum + item.price * item.quantity,
      0
    )
);

/*
|--------------------------------------------------------------------------
| Summary
|--------------------------------------------------------------------------
*/

export const selectCartSummary =
  createSelector(
    [
      selectSubtotal,
      selectTaxes,
      selectShippingFee,
      selectDiscount,
      selectGrandTotal,
      selectTotalItems,
      selectShopCount,
      selectUniqueItemCount,
      selectTotalQuantity,
    ],
    (
      subtotal,
      taxes,
      shippingFee,
      discount,
      grandTotal,
      totalItems,
      shopCount,
      uniqueItems,
      totalQuantity
    ) => ({
      subtotal,
      taxes,
      shippingFee,
      discount,
      grandTotal,
      totalItems,
      shopCount,
      uniqueItems,
      totalQuantity,
    })
  );