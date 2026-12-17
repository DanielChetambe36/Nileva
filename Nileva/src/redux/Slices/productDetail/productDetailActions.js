import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  getProductById,
  getProductReviews,
  getProductVariants,
  getProductStock,
  getProductSellers,
  getRelatedProducts,
  getFrequentlyBoughtTogether,
} from "./productDetailAPI";

export const fetchProductDetail = createAsyncThunk(
  "productDetail/fetchProductDetail",
  async (productId, { rejectWithValue }) => {
    try {
      return await getProductById(productId);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchProductReviews = createAsyncThunk(
  "productDetail/fetchProductReviews",
  async (productId, { rejectWithValue }) => {
    try {
      return await getProductReviews(productId);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchProductVariants = createAsyncThunk(
  "productDetail/fetchProductVariants",
  async (productId, { rejectWithValue }) => {
    try {
      return await getProductVariants(productId);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchProductStock = createAsyncThunk(
  "productDetail/fetchProductStock",
  async (productId, { rejectWithValue }) => {
    try {
      return await getProductStock(productId);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchProductSellers = createAsyncThunk(
  "productDetail/fetchProductSellers",
  async (productId, { rejectWithValue }) => {
    try {
      return await getProductSellers(productId);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchRelatedProducts = createAsyncThunk(
  "productDetail/fetchRelatedProducts",
  async (productId, { rejectWithValue }) => {
    try {
      return await getRelatedProducts(productId);
    } catch (error) {
      return rejectWithValue( error.message );
    }
  }
);

export const fetchFrequentlyBoughtTogether = createAsyncThunk(
  "productDetail/fetchFrequentlyBoughtTogether",
  async (productId, { rejectWithValue }) => {
    try {
      return await getFrequentlyBoughtTogether(productId);
    } catch (error) {
      return rejectWithValue( error.message);
    }
  }
);