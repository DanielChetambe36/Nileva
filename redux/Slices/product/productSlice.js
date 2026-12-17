// src/redux/product/productSlice.js

import { createSlice } from "@reduxjs/toolkit";

import {
  /* Producer */
  createProduct,
  updateProduct,
  deleteProduct,
  publishProduct,
  archiveProduct,
  uploadProductImages,
  deleteProductImage,
  fetchMyProducts,

  /* Discovery */
  fetchProducts,
  fetchProductById,
  searchProducts,
  fetchFeaturedProducts,
  fetchTrendingProducts,
  fetchRecommendedProducts,
  fetchNewArrivals,
  fetchCategories,
  fetchBrands,
  fetchProductsByCategory,
  fetchProductsByBrand,
  fetchProductByBarcode,
  fetchProductBySku,
  fetchSimilarProducts,
  fetchProductReviews,
  fetchProductRating,
  fetchProductSpecifications,
  fetchProductImages,
} from "./productActions";

const initialState = {
  /* General */
  loading: false,
  error: null,
  success: false,

  /* Product Collections */
  products: [],
  myProducts: [],
  featuredProducts: [],
  trendingProducts: [],
  recommendedProducts: [],
  newArrivals: [],
  searchResults: [],
  categoryProducts: [],
  brandProducts: [],
  similarProducts: [],

  /* Single Product */
  selectedProduct: null,
  barcodeProduct: null,
  skuProduct: null,

  /* Product Metadata */
  categories: [],
  brands: [],

  /* Product Details */
  reviews: [],
  rating: null,
  specifications: [],
  images: [],

  /* Pagination */
  page: 0,
  size: 20,
  totalPages: 0,
  totalElements: 0,
};

const productSlice = createSlice({
  name: "product",
  initialState,

  reducers: {
    clearProductError: (state) => {
      state.error = null;
    },

    clearProductSuccess: (state) => {
      state.success = false;
    },

    clearSelectedProduct: (state) => {
      state.selectedProduct = null;
      state.reviews = [];
      state.rating = null;
      state.specifications = [];
      state.images = [];
    },

    resetProductState: () => initialState,
  },

  extraReducers: (builder) => {
    builder

      /* ======================================================
         GENERIC PENDING
      ====================================================== */

      .addMatcher(
        (action) => action.type.startsWith("product/") && action.type.endsWith("/pending"),
        (state) => {
          state.loading = true;
          state.error = null;
          state.success = false;
        }
      )

      /* ======================================================
         GENERIC REJECTED
      ====================================================== */

      .addMatcher(
        (action) => action.type.startsWith("product/") && action.type.endsWith("/rejected"),
        (state, action) => {
          state.loading = false;
          state.error = action.payload || action.error.message;
        }
      )

      /* ======================================================
         CREATE PRODUCT
      ====================================================== */

      .addCase(createProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.myProducts.unshift(action.payload);
      })

      /* ======================================================
         UPDATE PRODUCT
      ====================================================== */

      .addCase(updateProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        const updated = action.payload;

        state.myProducts = state.myProducts.map((p) =>
          p.id === updated.id ? updated : p
        );

        state.products = state.products.map((p) =>
          p.id === updated.id ? updated : p
        );

        if (state.selectedProduct?.id === updated.id) {
          state.selectedProduct = updated;
        }
      })

      /* ======================================================
         DELETE PRODUCT
      ====================================================== */

      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        const id = action.meta.arg;

        state.myProducts = state.myProducts.filter((p) => p.id !== id);
        state.products = state.products.filter((p) => p.id !== id);
      })

      /* ======================================================
         PUBLISH PRODUCT
      ====================================================== */

      .addCase(publishProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        const updated = action.payload;

        state.myProducts = state.myProducts.map((p) =>
          p.id === updated.id ? updated : p
        );
      })

      /* ======================================================
         ARCHIVE PRODUCT
      ====================================================== */

      .addCase(archiveProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        const updated = action.payload;

        state.myProducts = state.myProducts.map((p) =>
          p.id === updated.id ? updated : p
        );
      })

      /* ======================================================
         PRODUCT IMAGES
      ====================================================== */

      .addCase(uploadProductImages.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.images = action.payload;
      })

      .addCase(deleteProductImage.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.images = state.images.filter(
          (img) => img.id !== action.meta.arg.imageId
        );
      })

      /* ======================================================
         MY PRODUCTS
      ====================================================== */

      .addCase(fetchMyProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.myProducts = action.payload.content || action.payload;
      })

      /* ======================================================
         PRODUCTS
      ====================================================== */

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;

        if (action.payload.content) {
          state.products = action.payload.content;
          state.page = action.payload.number;
          state.size = action.payload.size;
          state.totalPages = action.payload.totalPages;
          state.totalElements = action.payload.totalElements;
        } else {
          state.products = action.payload;
        }
      })

      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedProduct = action.payload;
      })

      .addCase(searchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.searchResults = action.payload;
      })

      .addCase(fetchFeaturedProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.featuredProducts = action.payload;
      })

      .addCase(fetchTrendingProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.trendingProducts = action.payload;
      })

      .addCase(fetchRecommendedProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.recommendedProducts = action.payload;
      })

      .addCase(fetchNewArrivals.fulfilled, (state, action) => {
        state.loading = false;
        state.newArrivals = action.payload;
      })

      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload;
      })

      .addCase(fetchBrands.fulfilled, (state, action) => {
        state.loading = false;
        state.brands = action.payload;
      })

      .addCase(fetchProductsByCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.categoryProducts = action.payload;
      })

      .addCase(fetchProductsByBrand.fulfilled, (state, action) => {
        state.loading = false;
        state.brandProducts = action.payload;
      })

      .addCase(fetchProductByBarcode.fulfilled, (state, action) => {
        state.loading = false;
        state.barcodeProduct = action.payload;
      })

      .addCase(fetchProductBySku.fulfilled, (state, action) => {
        state.loading = false;
        state.skuProduct = action.payload;
      })

      .addCase(fetchSimilarProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.similarProducts = action.payload;
      })

      .addCase(fetchProductReviews.fulfilled, (state, action) => {
        state.loading = false;
        state.reviews = action.payload;
      })

      .addCase(fetchProductRating.fulfilled, (state, action) => {
        state.loading = false;
        state.rating = action.payload;
      })

      .addCase(fetchProductSpecifications.fulfilled, (state, action) => {
        state.loading = false;
        state.specifications = action.payload;
      })

      .addCase(fetchProductImages.fulfilled, (state, action) => {
        state.loading = false;
        state.images = action.payload;
      });
  },
});

export const {
  clearProductError,
  clearProductSuccess,
  clearSelectedProduct,
  resetProductState,
} = productSlice.actions;

export default productSlice.reducer;