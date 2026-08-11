import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  // Authentication
  registerShopAPI,
  loginShopAPI,
  logoutShopAPI,
  refreshShopTokenAPI,

  // Profile
  fetchShopProfileAPI,
  updateShopProfileAPI,
  changeShopPasswordAPI,
  uploadShopLogoAPI,
  verifyShopAPI,

  // Discovery
  fetchShopsAPI,
  fetchShopByIdAPI,
  fetchNearbyShopsAPI,
  searchShopsAPI,
  fetchShopProductsAPI,

  // Management
  createShopAPI,
  updateShopAPI,
  deleteShopAPI,
  activateShopAPI,
  suspendShopAPI,
} from "./shopAPI";

/* SHOP AUTHENTICATION */
export const registerShop = createAsyncThunk(
  "shops/registerShop",
  async (shopData, { rejectWithValue }) => {
    try {
      return await registerShopAPI(shopData);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to register shop"
      );
    }
  }
);

export const loginShop = createAsyncThunk(
  "shops/loginShop",
  async (credentials, { rejectWithValue }) => {
    try {
      return await loginShopAPI(credentials);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to login"
      );
    }
  }
);

export const logoutShop = createAsyncThunk(
  "shops/logoutShop",
  async (_, { rejectWithValue }) => {
    try {
      return await logoutShopAPI();
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to logout"
      );
    }
  }
);

export const refreshShopToken = createAsyncThunk(
  "shops/refreshShopToken",
  async (refreshToken, { rejectWithValue }) => {
    try {
      return await refreshShopTokenAPI(refreshToken);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to refresh token"
      );
    }
  }
);

/* SHOP PROFILE */
export const fetchShopProfile = createAsyncThunk(
  "shops/fetchShopProfile",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchShopProfileAPI();
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch shop profile"
      );
    }
  }
);

export const updateShopProfile = createAsyncThunk(
  "shops/updateShopProfile",
  async (shopData, { rejectWithValue }) => {
    try {
      return await updateShopProfileAPI(shopData);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update profile"
      );
    }
  }
);

export const changeShopPassword = createAsyncThunk(
  "shops/changeShopPassword",
  async (passwordData, { rejectWithValue }) => {
    try {
      return await changeShopPasswordAPI(passwordData);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to change password"
      );
    }
  }
);

export const uploadShopLogo = createAsyncThunk(
  "shops/uploadShopLogo",
  async (formData, { rejectWithValue }) => {
    try {
      return await uploadShopLogoAPI(formData);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to upload logo"
      );
    }
  }
);

export const verifyShop = createAsyncThunk(
  "shops/verifyShop",
  async (verificationData, { rejectWithValue }) => {
    try {
      return await verifyShopAPI(verificationData);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to verify shop"
      );
    }
  }
);

/* SHOP DISCOVERY */
export const fetchShops = createAsyncThunk(
  "shops/fetchShops",
  async (params = {}, { rejectWithValue }) => {
    try {
      return await fetchShopsAPI(params);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch shops"
      );
    }
  }
);

export const fetchShopById = createAsyncThunk(
  "shops/fetchShopById",
  async (shopId, { rejectWithValue }) => {
    try {
      return await fetchShopByIdAPI(shopId);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch shop details"
      );
    }
  }
);

export const fetchNearbyShops = createAsyncThunk(
  "shops/fetchNearbyShops",
  async (location, { rejectWithValue }) => {
    try {
      return await fetchNearbyShopsAPI(location);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch nearby shops"
      );
    }
  }
);

export const searchShops = createAsyncThunk(
  "shops/searchShops",
  async (searchTerm, { rejectWithValue }) => {
    try {
      return await searchShopsAPI(searchTerm);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to search shops"
      );
    }
  }
);

export const fetchShopProducts = createAsyncThunk(
  "shops/fetchShopProducts",
  async ({ shopId, params = {} }, { rejectWithValue }) => {
    try {
      return await fetchShopProductsAPI(shopId, params);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch shop products"
      );
    }
  }
);

/* SHOP MANAGEMENT */
export const createShop = createAsyncThunk(
  "shops/createShop",
  async (shopData, { rejectWithValue }) => {
    try {
      return await createShopAPI(shopData);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create shop"
      );
    }
  }
);

export const updateShop = createAsyncThunk(
  "shops/updateShop",
  async ({ shopId, shopData }, { rejectWithValue }) => {
    try {
      return await updateShopAPI(shopId, shopData);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update shop"
      );
    }
  }
);

export const deleteShop = createAsyncThunk(
  "shops/deleteShop",
  async (shopId, { rejectWithValue }) => {
    try {
      return await deleteShopAPI(shopId);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete shop"
      );
    }
  }
);

export const activateShop = createAsyncThunk(
  "shops/activateShop",
  async (shopId, { rejectWithValue }) => {
    try {
      return await activateShopAPI(shopId);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to activate shop"
      );
    }
  }
);

export const suspendShop = createAsyncThunk(
  "shops/suspendShop",
  async (shopId, { rejectWithValue }) => {
    try {
      return await suspendShopAPI(shopId);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to suspend shop"
      );
    }
  }
);