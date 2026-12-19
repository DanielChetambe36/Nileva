import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [],
  loading: false,
  error: null,
  selectedProduct: null,
  filters: {
    category: "",
    price: "",
    brand: "",
  }
};

const productSlice = createSlice({
  name: "products",

  initialState,

  reducers: {

    setProducts: (state, action) => {
      state.products = action.payload;
    },

    setSelectedProduct: (state, action) => {
      state.selectedProduct = action.payload;
    },

    setCategoryFilter: (state, action) => {
      state.filters.category = action.payload;
    },

    clearFilters: (state) => {
      state.filters = {
        category: "",
        price: "",
        brand: "",
      };
    },
  },
});

export const {
  setProducts,
  setSelectedProduct,
  setCategoryFilter,
  clearFilters,
} = productSlice.actions;

export default productSlice.reducer