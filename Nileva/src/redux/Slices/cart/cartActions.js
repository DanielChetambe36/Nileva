import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  getCart,
  saveCart,
  addCartItem,
  updateCartItem,
  removeCartItem,
  clearServerCart,
  applyCoupon,
  validateInventory,
  estimateShipping,
  mergeGuestCart,
} from "./cartAPI";

/*
|--------------------------------------------------------------------------
| Load Cart
|--------------------------------------------------------------------------
*/

export const fetchCart = createAsyncThunk(
  "cart/fetchCart",
  async (_, { rejectWithValue }) => {
    try {
      return await getCart();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/*
|--------------------------------------------------------------------------
| Save Cart
|--------------------------------------------------------------------------
*/

export const syncCart = createAsyncThunk(
  "cart/syncCart",
  async (cart, { rejectWithValue }) => {
    try {
      return await saveCart(cart);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/*
|--------------------------------------------------------------------------
| Add Item
|--------------------------------------------------------------------------
*/

export const addItemToServer = createAsyncThunk(
  "cart/addItemToServer",
  async (item, { rejectWithValue }) => {
    try {
      return await addCartItem(item);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/*
|--------------------------------------------------------------------------
| Update Item
|--------------------------------------------------------------------------
*/

export const updateServerItem = createAsyncThunk(
  "cart/updateServerItem",
  async (
    { cartItemId, quantity },
    { rejectWithValue }
  ) => {
    try {
      return await updateCartItem(
        cartItemId,
        quantity
      );
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/*
|--------------------------------------------------------------------------
| Remove Item
|--------------------------------------------------------------------------
*/

export const removeServerItem = createAsyncThunk(
  "cart/removeServerItem",
  async (cartItemId, { rejectWithValue }) => {
    try {
      return await removeCartItem(cartItemId);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/*
|--------------------------------------------------------------------------
| Clear Cart
|--------------------------------------------------------------------------
*/

export const clearServerCartAction =
  createAsyncThunk(
    "cart/clearServerCart",
    async (_, { rejectWithValue }) => {
      try {
        await clearServerCart();
        return true;
      } catch (error) {
        return rejectWithValue(error.message);
      }
    }
  );

/*
|--------------------------------------------------------------------------
| Coupon
|--------------------------------------------------------------------------
*/

export const applyCouponAction =
  createAsyncThunk(
    "cart/applyCoupon",
    async (couponCode, { rejectWithValue }) => {
      try {
        return await applyCoupon(couponCode);
      } catch (error) {
        return rejectWithValue(error.message);
      }
    }
  );

/*
|--------------------------------------------------------------------------
| Inventory Validation
|--------------------------------------------------------------------------
*/

export const validateCartInventory =
  createAsyncThunk(
    "cart/validateInventory",
    async (_, { rejectWithValue }) => {
      try {
        return await validateInventory();
      } catch (error) {
        return rejectWithValue(error.message);
      }
    }
  );

/*
|--------------------------------------------------------------------------
| Shipping Estimate
|--------------------------------------------------------------------------
*/

export const estimateCartShipping =
  createAsyncThunk(
    "cart/estimateShipping",
    async (addressId, { rejectWithValue }) => {
      try {
        return await estimateShipping(addressId);
      } catch (error) {
        return rejectWithValue(error.message);
      }
    }
  );

/*
|--------------------------------------------------------------------------
| Merge Guest Cart
|--------------------------------------------------------------------------
*/

export const mergeCart =
  createAsyncThunk(
    "cart/mergeCart",
    async (guestCart, { rejectWithValue }) => {
      try {
        return await mergeGuestCart(guestCart);
      } catch (error) {
        return rejectWithValue(error.message);
      }
    }
  );