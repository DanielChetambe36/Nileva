import { createSlice } from "@reduxjs/toolkit";

import {
  fetchProductDetail,
  fetchProductReviews,
  fetchProductVariants,
  fetchProductStock,
  fetchProductSellers,
  fetchRelatedProducts,
  fetchFrequentlyBoughtTogether,
} from "./productDetailActions";

const initialState = {
  // ==============================
  // Product
  // ==============================
  selectedProduct: null,

  selectedQuantity: 1,

  // ==============================
  // Images
  // ==============================
  images: [],

  // ==============================
  // Variants
  // ==============================
  variants: [],

  selectedVariant: null,

  // ==============================
  // Inventory
  // ==============================
  stock: {
    available: 0,
    status: "OUT_OF_STOCK",
  },

  // ==============================
  // Reviews
  // ==============================
  reviews: [],

  ratings: {
    average: 0,
    totalReviews: 0,

    distribution: {
      five: 0,
      four: 0,
      three: 0,
      two: 0,
      one: 0,
    },
  },

  // ==============================
  // Sellers
  // ==============================
  sellers: [],

  selectedSeller: null,

  // ==============================
  // Related Products
  // ==============================
  relatedProducts: [],

  frequentlyBoughtTogether: [],

  recommendedProducts: [],

  // ==============================
  // UI
  // ==============================
  loading: {
    product: false,
    reviews: false,
    sellers: false,
  },

  error: {
    product: null,
    reviews: null,
    sellers: null,
  },
};

const productDetailSlice = createSlice({
  name: "productDetail",

  initialState,

  reducers: {
    /*
    ==================================
    Selected Product
    ==================================
    */

    setSelectedProduct(state, action) {
      state.selectedProduct = action.payload;
    },

    clearSelectedProduct(state) {
      state.selectedProduct = null;
    },

    /*
    ==================================
    Images
    ==================================
    */

    setImages(state, action) {
      state.images = action.payload;
    },

    /*
    ==================================
    Variant
    ==================================
    */

    selectVariant(state, action) {
      state.selectedVariant = action.payload;
    },

    /*
    ==================================
    Seller
    ==================================
    */

    selectSeller(state, action) {
      state.selectedSeller = action.payload;
    },

    /*
    ==================================
    Reset
    ==================================
    */

    resetProductDetail() {
      return initialState;
    },

    setSelectedQuantity(state, action) {
    state.selectedQuantity = action.payload;
    },

    increaseQuantity(state) {
        state.selectedQuantity += 1;
    },

    decreaseQuantity(state) {
        if (state.selectedQuantity > 1) {
            state.selectedQuantity -= 1;
        }
    },
  },

  extraReducers: (builder) => {

    /*
    ==================================================
    Product
    ==================================================
    */

    builder

        .addCase(fetchProductDetail.pending, (state) => {
            state.loading.product = true;
            state.error.product = null;
        })

        .addCase(fetchProductDetail.fulfilled, (state, action) => {
            state.loading.product = false;

            state.selectedProduct = action.payload;

            state.images = action.payload.images || [];

            state.ratings = action.payload.ratings || state.ratings;
        })

        .addCase(fetchProductDetail.rejected, (state, action) => {
            state.loading.product = false;
            state.error.product = action.payload;
        })

    /*
    ==================================================
    Reviews
    ==================================================
    */

        .addCase(fetchProductReviews.pending, (state) => {
            state.loading.reviews = true;
            state.error.reviews = null;
        })

        .addCase(fetchProductReviews.fulfilled, (state, action) => {

            state.loading.reviews = false;

            state.reviews = action.payload;
        })

        .addCase(fetchProductReviews.rejected, (state, action) => {

            state.loading.reviews = false;

            state.error.reviews = action.payload;
        })

    /*
    ==================================================
    Variants
    ==================================================
    */

        .addCase(fetchProductVariants.fulfilled, (state, action) => {

            state.variants = action.payload;

            if (action.payload.length > 0) {

                state.selectedVariant = action.payload[0];

            }

        })

    /*
    ==================================================
    Stock
    ==================================================
    */

        .addCase(fetchProductStock.fulfilled, (state, action) => {

            state.stock = action.payload;

        })

    /*
    ==================================================
    Sellers
    ==================================================
    */

        .addCase(fetchProductSellers.pending, (state) => {

            state.loading.sellers = true;

            state.error.sellers = null;

        })

        .addCase(fetchProductSellers.fulfilled, (state, action) => {

            state.loading.sellers = false;

            state.sellers = action.payload;

            if (action.payload.length > 0) {

                state.selectedSeller = action.payload[0];

            }

        })

        .addCase(fetchProductSellers.rejected, (state, action) => {

            state.loading.sellers = false;

            state.error.sellers = action.payload;

        })

    /*
    ==================================================
    Related Products
    ==================================================
    */

        .addCase(fetchRelatedProducts.fulfilled, (state, action) => {

            state.relatedProducts = action.payload;

        })

    /*
    ==================================================
    Frequently Bought Together
    ==================================================
    */

        .addCase(fetchFrequentlyBoughtTogether.fulfilled, (state, action) => {

            state.frequentlyBoughtTogether = action.payload;

        });

}
});

export const {
  setSelectedProduct,
  clearSelectedProduct,
  setImages,
  selectVariant,
  selectSeller,
  resetProductDetail,
  setSelectedQuantity,
  increaseQuantity,
  decreaseQuantity,
} = productDetailSlice.actions;

export default productDetailSlice.reducer;

/**
 * For TradePulse, I recommend loading the product details in parallel 
 * instead of sequentially. On the Product Details page, 
 * dispatch all the async actions at once:
 * 
 * useEffect(() => {
  dispatch(fetchProductDetail(productId));
  dispatch(fetchProductReviews(productId));
  dispatch(fetchProductVariants(productId));
  dispatch(fetchProductStock(productId));
  dispatch(fetchProductSellers(productId));
  dispatch(fetchRelatedProducts(productId));
  dispatch(fetchFrequentlyBoughtTogether(productId));
}, [dispatch, productId]);
 */