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
  async (_, thunkAPI) => {
    try {
      return await getCart();
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

/*
|--------------------------------------------------------------------------
| Sync Cart
|--------------------------------------------------------------------------
*/

export const syncCart = createAsyncThunk(
  "cart/syncCart",
  async (cart, thunkAPI) => {
    try {
      return await saveCart(cart);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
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
  async (item, thunkAPI) => {
    try {
      return await addCartItem(item);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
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
  async ({ cartItemId, quantity }, thunkAPI) => {
    try {
      return await updateCartItem(cartItemId, quantity);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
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
  async (cartItemId, thunkAPI) => {
    try {
      return await removeCartItem(cartItemId);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

/*
|--------------------------------------------------------------------------
| Clear Cart
|--------------------------------------------------------------------------
*/

export const clearServerCartAction = createAsyncThunk(
  "cart/clearServerCart",
  async (_, thunkAPI) => {
    try {
      await clearServerCart();
      return true;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

/*
|--------------------------------------------------------------------------
| Apply Coupon
|--------------------------------------------------------------------------
*/

export const applyCouponAction = createAsyncThunk(
  "cart/applyCoupon",
  async (couponCode, thunkAPI) => {
    try {
      return await applyCoupon(couponCode);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

/*
|--------------------------------------------------------------------------
| Validate Inventory
|--------------------------------------------------------------------------
*/

export const validateCartInventory = createAsyncThunk(
  "cart/validateInventory",
  async (_, thunkAPI) => {
    try {
      return await validateInventory();
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

/*
|--------------------------------------------------------------------------
| Estimate Shipping
|--------------------------------------------------------------------------
*/

export const estimateCartShipping = createAsyncThunk(
  "cart/estimateShipping",
  async (addressId, thunkAPI) => {
    try {
      return await estimateShipping(addressId);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

/*
|--------------------------------------------------------------------------
| Merge Guest Cart
|--------------------------------------------------------------------------
*/

export const mergeCart = createAsyncThunk(
  "cart/mergeCart",
  async (guestCart, thunkAPI) => {
    try {
      return await mergeGuestCart(guestCart);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);