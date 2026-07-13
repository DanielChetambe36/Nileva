/**
 * product/
│
├── productSlice.js         ← Redux state & reducers
├── productSelectors.js     ← Derived data
├── productActions.js       ← Async thunks
└── productAPI.js           ← Backend communication
 */

import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  getProducts,
  getCategories,
  getBrands,
  getFeaturedProducts,
  getTrendingProducts,
  getRecommendedProducts,
  searchProducts,
} from "./productAPI";

/*
|--------------------------------------------------------------------------
| Products
|--------------------------------------------------------------------------
*/

export const fetchProducts = createAsyncThunk(
  "product/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      return await getProducts();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/*
|--------------------------------------------------------------------------
| Categories
|--------------------------------------------------------------------------
*/

export const fetchCategories = createAsyncThunk(
  "product/fetchCategories",
  async (_, { rejectWithValue }) => {
    try {
      return await getCategories();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/*
|--------------------------------------------------------------------------
| Brands
|--------------------------------------------------------------------------
*/

export const fetchBrands = createAsyncThunk(
  "product/fetchBrands",
  async (_, { rejectWithValue }) => {
    try {
      return await getBrands();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/*
|--------------------------------------------------------------------------
| Featured Products
|--------------------------------------------------------------------------
*/

export const fetchFeaturedProducts = createAsyncThunk(
  "product/fetchFeaturedProducts",
  async (_, { rejectWithValue }) => {
    try {
      return await getFeaturedProducts();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/*
|--------------------------------------------------------------------------
| Trending Products
|--------------------------------------------------------------------------
*/

export const fetchTrendingProducts = createAsyncThunk(
  "product/fetchTrendingProducts",
  async (_, { rejectWithValue }) => {
    try {
      return await getTrendingProducts();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/*
|--------------------------------------------------------------------------
| Recommended Products
|--------------------------------------------------------------------------
*/

export const fetchRecommendedProducts = createAsyncThunk(
  "product/fetchRecommendedProducts",
  async (_, { rejectWithValue }) => {
    try {
      return await getRecommendedProducts();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/*
|--------------------------------------------------------------------------
| Search Products
|--------------------------------------------------------------------------
*/

export const fetchSearchResults = createAsyncThunk(
  "product/fetchSearchResults",
  async (keyword, { rejectWithValue }) => {
    try {
      return await searchProducts(keyword);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);