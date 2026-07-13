import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  // ============================
  // Product Data
  // ============================
  products: [],
  featuredProducts: [],
  trendingProducts: [],
  recommendedProducts: [],
  recentlyViewed: [],

  // ============================
  // Product Metadata
  // ============================
  categories: [],
  brands: [],

  // ============================
  // Search
  // ============================
  search: "",

  // ============================
  // Filters
  // ============================
  filters: {
    category: "",
    brand: "",
    minPrice: 0,
    maxPrice: 1000000,
    rating: 0,
    availability: "all",
  },

  // ============================
  // Sorting
  // ============================
  sorting: {
    field: "name",
    direction: "asc",
  },

  // ============================
  // Pagination
  // ============================
  pagination: {
    currentPage: 1,
    pageSize: 20,
    totalPages: 1,
    totalProducts: 0,
  },

  // ============================
  // Loading
  // ============================
  loading: false,

  // ============================
  // Error
  // ============================
  error: null,
};

const productSlice = createSlice({
  name: "product",

  initialState,

  reducers: {
    // ============================
    // Loading
    // ============================
    setLoading(state, action) {
      state.loading = action.payload;
    },

    setError(state, action) {
      state.error = action.payload;
    },

    // ============================
    // Products
    // ============================
    setProducts(state, action) {
      state.products = action.payload;
      state.pagination.totalProducts = action.payload.length;
    },

    setFeaturedProducts(state, action) {
      state.featuredProducts = action.payload;
    },

    setTrendingProducts(state, action) {
      state.trendingProducts = action.payload;
    },

    setRecommendedProducts(state, action) {
      state.recommendedProducts = action.payload;
    },

    // ============================
    // Metadata
    // ============================
    setCategories(state, action) {
      state.categories = action.payload;
    },

    setBrands(state, action) {
      state.brands = action.payload;
    },

    // ============================
    // Search
    // ============================
    setSearch(state, action) {
      state.search = action.payload;
      state.pagination.currentPage = 1;
    },

    clearSearch(state) {
      state.search = "";
    },

    // ============================
    // Filters
    // ============================
    updateFilters(state, action) {
      state.filters = {
        ...state.filters,
        ...action.payload,
      };

      state.pagination.currentPage = 1;
    },

    clearFilters(state) {
      state.filters = initialState.filters;
    },

    // ============================
    // Sorting
    // ============================
    setSorting(state, action) {
      state.sorting = action.payload;
    },

    // ============================
    // Pagination
    // ============================
    setCurrentPage(state, action) {
      state.pagination.currentPage = action.payload;
    },

    setPageSize(state, action) {
      state.pagination.pageSize = action.payload;
    },

    setTotalPages(state, action) {
      state.pagination.totalPages = action.payload;
    },

    // ============================
    // Recently Viewed
    // ============================
    addRecentlyViewed(state, action) {
      const product = action.payload;

      state.recentlyViewed = [
        product,
        ...state.recentlyViewed.filter(
          (item) => item.id !== product.id
        ),
      ].slice(0, 20);
    },

    clearRecentlyViewed(state) {
      state.recentlyViewed = [];
    },

    // ============================
    // Reset Entire Product State
    // ============================
    resetProductState() {
      return initialState;
    },
  },
});

export const {
  setLoading,
  setError,

  setProducts,
  setFeaturedProducts,
  setTrendingProducts,
  setRecommendedProducts,

  setCategories,
  setBrands,

  setSearch,
  clearSearch,

  updateFilters,
  clearFilters,

  setSorting,

  setCurrentPage,
  setPageSize,
  setTotalPages,

  addRecentlyViewed,
  clearRecentlyViewed,

  resetProductState,
} = productSlice.actions;

export default productSlice.reducer;

/**
 * import { createSlice } from "@reduxjs/toolkit";

import {
  fetchProducts,
  fetchCategories,
  fetchBrands,
  fetchFeaturedProducts,
  fetchTrendingProducts,
  fetchRecommendedProducts,
  fetchSearchResults,
} from "./productActions";
 */

/**
 * import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchProducts } from "../redux/slices/product/productActions";

import {
  selectPaginatedProducts,
  selectLoading,
} from "../redux/slices/product/productSelectors";

export default function Marketplace() {
  const dispatch = useDispatch();

  const products = useSelector(selectPaginatedProducts);

  const loading = useSelector(selectLoading);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <>
      {products.map((product) => (
        <div key={product.id}>{product.name}</div>
      ))}
    </>
  );
}
 */