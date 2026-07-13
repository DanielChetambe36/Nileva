import { createSlice } from "@reduxjs/toolkit";

import {
  findShop,
  findItem,
  updateShopTotals,
  updateCartTotals,
} from "./cartUtils";

import {
  fetchCart,
  syncCart,
  applyCouponAction,
  clearServerCartAction,
  estimateCartShipping,
} from "./cartActions";

const initialState = {
  shops: [],

  subtotal: 0,

  taxes: 0,

  shippingFee: 0,

  discount: 0,

  coupon: null,

  grandTotal: 0,

  totalItems: 0,

  loading: false,

  error: null,
};

const cartSlice = createSlice({
  name: "cart",

  initialState,

  reducers: {
    /*
    ======================================================
    Add Item
    ======================================================
    */
    addItem(state, action) {
      const item = action.payload;

      let shop = findShop(state.shops, item.shopId);

      if (!shop) {
        shop = {
          shopId: item.shopId,
          shopName: item.shopName,

          items: [],

          subtotal: 0,

          totalItems: 0,
        };

        state.shops.push(shop);
      }

      const existingItem = findItem(
        shop,
        item.productId,
        item.variant?.id,
        item.sellerId
      );

      if (existingItem) {
        existingItem.quantity += item.quantity;
      } else {
        shop.items.push({
          ...item,
        });
      }

      updateShopTotals(shop);

      updateCartTotals(state);
    },

    /*
    ======================================================
    Remove Item
    ======================================================
    */
    removeItem(state, action) {
      const {
        shopId,
        productId,
        variantId,
        sellerId,
      } = action.payload;

      const shop = findShop(state.shops, shopId);

      if (!shop) return;

      shop.items = shop.items.filter(
        (item) =>
          !(
            item.productId === productId &&
            item.variant?.id === variantId &&
            item.sellerId === sellerId
          )
      );

      if (shop.items.length === 0) {
        state.shops = state.shops.filter(
          (s) => s.shopId !== shopId
        );
      } else {
        updateShopTotals(shop);
      }

      updateCartTotals(state);
    },

    /*
    ======================================================
    Increase Quantity
    ======================================================
    */
    increaseQuantity(state, action) {
      const {
        shopId,
        productId,
        variantId,
        sellerId,
      } = action.payload;

      const shop = findShop(state.shops, shopId);

      if (!shop) return;

      const item = findItem(
        shop,
        productId,
        variantId,
        sellerId
      );

      if (!item) return;

      item.quantity++;

      updateShopTotals(shop);

      updateCartTotals(state);
    },

    /*
    ======================================================
    Decrease Quantity
    ======================================================
    */
    decreaseQuantity(state, action) {
      const {
        shopId,
        productId,
        variantId,
        sellerId,
      } = action.payload;

      const shop = findShop(state.shops, shopId);

      if (!shop) return;

      const item = findItem(
        shop,
        productId,
        variantId,
        sellerId
      );

      if (!item) return;

      if (item.quantity > 1) {
        item.quantity--;
      }

      updateShopTotals(shop);

      updateCartTotals(state);
    },

    /*
    ======================================================
    Update Quantity
    ======================================================
    */
    updateQuantity(state, action) {
      const {
        shopId,
        productId,
        variantId,
        sellerId,
        quantity,
      } = action.payload;

      const shop = findShop(state.shops, shopId);

      if (!shop) return;

      const item = findItem(
        shop,
        productId,
        variantId,
        sellerId
      );

      if (!item) return;

      item.quantity = quantity;

      updateShopTotals(shop);

      updateCartTotals(state);
    },

    /*
    ======================================================
    Coupon
    ======================================================
    */
    applyCoupon(state, action) {
      state.coupon = action.payload;

      updateCartTotals(state);
    },

    removeCoupon(state) {
      state.coupon = null;

      updateCartTotals(state);
    },

    /*
    ======================================================
    Shop
    ======================================================
    */
    clearShop(state, action) {
      const shopId = action.payload;

      state.shops = state.shops.filter(
        (shop) => shop.shopId !== shopId
      );

      updateCartTotals(state);
    },

    /*
    ======================================================
    Cart
    ======================================================
    */
    clearCart() {
      return initialState;
    },
  },

  extraReducers: (builder) => {
  builder

    /*
    ============================================
    Fetch Cart
    ============================================
    */

    .addCase(fetchCart.pending, (state) => {
      state.loading = true;
      state.error = null;
    })

    .addCase(fetchCart.fulfilled, (state, action) => {
      state.loading = false;

      return {
        ...state,
        ...action.payload,
      };
    })

    .addCase(fetchCart.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })

    /*
    ============================================
    Sync Cart
    ============================================
    */

    .addCase(syncCart.pending, (state) => {
      state.loading = true;
    })

    .addCase(syncCart.fulfilled, (state) => {
      state.loading = false;
    })

    .addCase(syncCart.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })

    /*
    ============================================
    Coupon
    ============================================
    */

    .addCase(applyCouponAction.fulfilled, (state, action) => {
      state.coupon = action.payload.coupon;
      state.discount = action.payload.discount;
      state.grandTotal = action.payload.grandTotal;
    })

    /*
    ============================================
    Shipping
    ============================================
    */

    .addCase(estimateCartShipping.fulfilled, (state, action) => {
      state.shippingFee = action.payload.shippingFee;
      updateCartTotals(state);
    })

    /*
    ============================================
    Clear Cart
    ============================================
    */

    .addCase(clearServerCartAction.fulfilled, () => initialState);
}
});

export const {
  addItem,
  removeItem,

  increaseQuantity,
  decreaseQuantity,
  updateQuantity,

  applyCoupon,
  removeCoupon,

  clearShop,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;