/**
 * product/
│
├── productSlice.js         ← Redux state & reducers
├── productSelectors.js     ← Derived data
├── productActions.js       ← Async thunks
└── productAPI.js           ← Backend communication
 */

// src/redux/product/productActions.js

import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  /* Producer Management */
  createProductAPI,
  updateProductAPI,
  deleteProductAPI,
  publishProductAPI,
  archiveProductAPI,
  uploadProductImagesAPI,
  deleteProductImageAPI,
  getMyProductsAPI,

  /* Discovery */
  getProductsAPI,
  getProductByIdAPI,
  searchProductsAPI,
  getFeaturedProductsAPI,
  getTrendingProductsAPI,
  getRecommendedProductsAPI,
  getNewArrivalsAPI,
  getCategoriesAPI,
  getBrandsAPI,
  getProductsByCategoryAPI,
  getProductsByBrandAPI,
  getProductByBarcodeAPI,
  getProductBySkuAPI,
  getSimilarProductsAPI,
  getProductReviewsAPI,
  getProductRatingAPI,
  getProductSpecificationsAPI,
  getProductImagesAPI,
} from "./productAPI";

/* ==========================================================
   PRODUCER MANAGEMENT
========================================================== */

export const createProduct = createAsyncThunk(
  "product/createProduct",
  async (productData, thunkAPI) => {
    try {
      return await createProductAPI(productData);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const updateProduct = createAsyncThunk(
  "product/updateProduct",
  async ({ productId, productData }, thunkAPI) => {
    try {
      return await updateProductAPI(productId, productData);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const deleteProduct = createAsyncThunk(
  "product/deleteProduct",
  async (productId, thunkAPI) => {
    try {
      return await deleteProductAPI(productId);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const publishProduct = createAsyncThunk(
  "product/publishProduct",
  async (productId, thunkAPI) => {
    try {
      return await publishProductAPI(productId);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const archiveProduct = createAsyncThunk(
  "product/archiveProduct",
  async (productId, thunkAPI) => {
    try {
      return await archiveProductAPI(productId);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const uploadProductImages = createAsyncThunk(
  "product/uploadImages",
  async ({ productId, formData }, thunkAPI) => {
    try {
      return await uploadProductImagesAPI(productId, formData);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const deleteProductImage = createAsyncThunk(
  "product/deleteImage",
  async ({ productId, imageId }, thunkAPI) => {
    try {
      return await deleteProductImageAPI(productId, imageId);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchMyProducts = createAsyncThunk(
  "product/fetchMyProducts",
  async (_, thunkAPI) => {
    try {
      return await getMyProductsAPI();
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

/* ==========================================================
   PRODUCT DISCOVERY
========================================================== */

export const fetchProducts = createAsyncThunk(
  "product/fetchProducts",
  async (params, thunkAPI) => {
    try {
      return await getProductsAPI(params);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchProductById = createAsyncThunk(
  "product/fetchProductById",
  async (productId, thunkAPI) => {
    try {
      return await getProductByIdAPI(productId);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const searchProducts = createAsyncThunk(
  "product/searchProducts",
  async (keyword, thunkAPI) => {
    try {
      return await searchProductsAPI(keyword);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchFeaturedProducts = createAsyncThunk(
  "product/fetchFeaturedProducts",
  async (_, thunkAPI) => {
    try {
      return await getFeaturedProductsAPI();
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchTrendingProducts = createAsyncThunk(
  "product/fetchTrendingProducts",
  async (_, thunkAPI) => {
    try {
      return await getTrendingProductsAPI();
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchRecommendedProducts = createAsyncThunk(
  "product/fetchRecommendedProducts",
  async (_, thunkAPI) => {
    try {
      return await getRecommendedProductsAPI();
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchNewArrivals = createAsyncThunk(
  "product/fetchNewArrivals",
  async (_, thunkAPI) => {
    try {
      return await getNewArrivalsAPI();
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchCategories = createAsyncThunk(
  "product/fetchCategories",
  async (_, thunkAPI) => {
    try {
      return await getCategoriesAPI();
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchBrands = createAsyncThunk(
  "product/fetchBrands",
  async (_, thunkAPI) => {
    try {
      return await getBrandsAPI();
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchProductsByCategory = createAsyncThunk(
  "product/fetchProductsByCategory",
  async (categoryId, thunkAPI) => {
    try {
      return await getProductsByCategoryAPI(categoryId);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchProductsByBrand = createAsyncThunk(
  "product/fetchProductsByBrand",
  async (brandId, thunkAPI) => {
    try {
      return await getProductsByBrandAPI(brandId);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchProductByBarcode = createAsyncThunk(
  "product/fetchProductByBarcode",
  async (barcode, thunkAPI) => {
    try {
      return await getProductByBarcodeAPI(barcode);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchProductBySku = createAsyncThunk(
  "product/fetchProductBySku",
  async (sku, thunkAPI) => {
    try {
      return await getProductBySkuAPI(sku);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchSimilarProducts = createAsyncThunk(
  "product/fetchSimilarProducts",
  async (productId, thunkAPI) => {
    try {
      return await getSimilarProductsAPI(productId);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchProductReviews = createAsyncThunk(
  "product/fetchProductReviews",
  async (productId, thunkAPI) => {
    try {
      return await getProductReviewsAPI(productId);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchProductRating = createAsyncThunk(
  "product/fetchProductRating",
  async (productId, thunkAPI) => {
    try {
      return await getProductRatingAPI(productId);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchProductSpecifications = createAsyncThunk(
  "product/fetchProductSpecifications",
  async (productId, thunkAPI) => {
    try {
      return await getProductSpecificationsAPI(productId);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchProductImages = createAsyncThunk(
  "product/fetchProductImages",
  async (productId, thunkAPI) => {
    try {
      return await getProductImagesAPI(productId);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);