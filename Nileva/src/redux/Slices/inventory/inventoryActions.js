import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  getInventoriesAPI,
  getInventoryAPI,
  getInventoryByProductAPI,
  getInventoryByShopAPI,
  createInventoryAPI,
  updateInventoryAPI,
  deleteInventoryAPI,
  increaseStockAPI,
  decreaseStockAPI,
  reserveStockAPI,
  releaseReservedStockAPI,
  adjustStockAPI,
  getLowStockAPI,
} from "./inventoryAPI";

const errorPayload = (error) =>
  error.response?.data?.message || error.message;

/*
|--------------------------------------------------------------------------
| CRUD
|--------------------------------------------------------------------------
*/

export const fetchInventories = createAsyncThunk(
  "inventory/fetchInventories",
  async (params, thunkAPI) => {
    try {
      const { data } = await getInventoriesAPI(params);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(errorPayload(error));
    }
  }
);

export const fetchInventory = createAsyncThunk(
  "inventory/fetchInventory",
  async (inventoryId, thunkAPI) => {
    try {
      const { data } = await getInventoryAPI(inventoryId);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(errorPayload(error));
    }
  }
);

export const fetchInventoryByProduct = createAsyncThunk(
  "inventory/fetchInventoryByProduct",
  async (productId, thunkAPI) => {
    try {
      const { data } = await getInventoryByProductAPI(productId);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(errorPayload(error));
    }
  }
);

export const fetchInventoryByShop = createAsyncThunk(
  "inventory/fetchInventoryByShop",
  async (shopId, thunkAPI) => {
    try {
      const { data } = await getInventoryByShopAPI(shopId);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(errorPayload(error));
    }
  }
);

export const createInventory = createAsyncThunk(
  "inventory/createInventory",
  async (payload, thunkAPI) => {
    try {
      const { data } = await createInventoryAPI(payload);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(errorPayload(error));
    }
  }
);

export const updateInventory = createAsyncThunk(
  "inventory/updateInventory",
  async ({ inventoryId, payload }, thunkAPI) => {
    try {
      const { data } = await updateInventoryAPI(inventoryId, payload);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(errorPayload(error));
    }
  }
);

export const deleteInventory = createAsyncThunk(
  "inventory/deleteInventory",
  async (inventoryId, thunkAPI) => {
    try {
      await deleteInventoryAPI(inventoryId);
      return inventoryId;
    } catch (error) {
      return thunkAPI.rejectWithValue(errorPayload(error));
    }
  }
);

/*
|--------------------------------------------------------------------------
| Stock
|--------------------------------------------------------------------------
*/

export const increaseStock = createAsyncThunk(
  "inventory/increaseStock",
  async ({ inventoryId, quantity }, thunkAPI) => {
    try {
      const { data } = await increaseStockAPI(inventoryId, quantity);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(errorPayload(error));
    }
  }
);

export const decreaseStock = createAsyncThunk(
  "inventory/decreaseStock",
  async ({ inventoryId, quantity }, thunkAPI) => {
    try {
      const { data } = await decreaseStockAPI(inventoryId, quantity);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(errorPayload(error));
    }
  }
);

export const reserveStock = createAsyncThunk(
  "inventory/reserveStock",
  async ({ inventoryId, quantity }, thunkAPI) => {
    try {
      const { data } = await reserveStockAPI(inventoryId, quantity);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(errorPayload(error));
    }
  }
);

export const releaseReservedStock = createAsyncThunk(
  "inventory/releaseReservedStock",
  async ({ inventoryId, quantity }, thunkAPI) => {
    try {
      const { data } = await releaseReservedStockAPI(
        inventoryId,
        quantity
      );
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(errorPayload(error));
    }
  }
);

export const adjustStock = createAsyncThunk(
  "inventory/adjustStock",
  async ({ inventoryId, quantity, reason }, thunkAPI) => {
    try {
      const { data } = await adjustStockAPI(
        inventoryId,
        quantity,
        reason
      );
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(errorPayload(error));
    }
  }
);

export const fetchLowStock = createAsyncThunk(
  "inventory/fetchLowStock",
  async (_, thunkAPI) => {
    try {
      const { data } = await getLowStockAPI();
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(errorPayload(error));
    }
  }
);