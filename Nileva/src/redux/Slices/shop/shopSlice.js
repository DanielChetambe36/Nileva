import { createSlice } from "@reduxjs/toolkit";

import {
  // Authentication
  registerShop,
  loginShop,
  logoutShop,
  refreshShopToken,

  // Profile
  fetchShopProfile,
  updateShopProfile,
  changeShopPassword,
  uploadShopLogo,
  verifyShop,

  // Discovery
  fetchShops,
  fetchShopById,
  fetchNearbyShops,
  searchShops,
  fetchShopProducts,

  // Management
  createShop,
  updateShop,
  deleteShop,
  activateShop,
  suspendShop,
} from "./shopActions";

const initialState = {
  /*  AUTH */
  isAuthenticated: false,
  accessToken: null,
  refreshToken: null,

  /* PROFILE */
  profile: null,
  verificationStatus: "UNVERIFIED",

  /* DISCOVERY */
  shops: [],
  nearbyShops: [],
  searchResults: [],
  selectedShop: null,
  shopProducts: [],

  pagination: {
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 0,
  },

  filters: {
    search: "",
    category: "",
    location: "",
    minRating: 0,
    maxDistance: null,
  },

  /* LOADING */
  loading: false,
  authLoading: false,
  profileLoading: false,
  nearbyLoading: false,
  searchLoading: false,
  productsLoading: false,
  managementLoading: false,

  /* ERRORS */
  error: null,
  authError: null,
  profileError: null,
  selectedShopError: null,
  productsError: null,
};

const shopSlice = createSlice({
  name: "shops",
  initialState,

  reducers: {
    setShopFilters(state, action) {
      state.filters = {
        ...state.filters,
        ...action.payload,
      };
    },

    clearShopFilters(state) {
      state.filters = initialState.filters;
    },

    setSelectedShop(state, action) {
      state.selectedShop = action.payload;
    },

    clearSelectedShop(state) {
      state.selectedShop = null;
      state.shopProducts = [];
    },

    clearShopErrors(state) {
      state.error = null;
      state.authError = null;
      state.profileError = null;
      state.selectedShopError = null;
      state.productsError = null;
    },

    clearShopSession(state) {
      state.isAuthenticated = false;
      state.accessToken = null;
      state.refreshToken = null;
      state.profile = null;
    },
  },

  extraReducers: (builder) => {
    /* AUTHENTICATION */
    builder
      .addCase(registerShop.pending, (state) => {
        state.authLoading = true;
        state.authError = null;
      })

      .addCase(registerShop.fulfilled, (state) => {
        state.authLoading = false;
      })

      .addCase(registerShop.rejected, (state, action) => {
        state.authLoading = false;
        state.authError = action.payload;
      })

      .addCase(loginShop.pending, (state) => {
        state.authLoading = true;
      })

      .addCase(loginShop.fulfilled, (state, action) => {
        state.authLoading = false;
        state.isAuthenticated = true;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        state.profile = action.payload.shop;
      })

      .addCase(loginShop.rejected, (state, action) => {
        state.authLoading = false;
        state.authError = action.payload;
      })

      .addCase(logoutShop.fulfilled, (state) => {
        state.isAuthenticated = false;
        state.accessToken = null;
        state.refreshToken = null;
        state.profile = null;
      })

      .addCase(refreshShopToken.fulfilled, (state, action) => {
        state.accessToken = action.payload.accessToken;
      });

    /* PROFILE */
    builder
      .addCase(fetchShopProfile.pending, (state) => {
        state.profileLoading = true;
      })

      .addCase(fetchShopProfile.fulfilled, (state, action) => {
        state.profileLoading = false;
        state.profile = action.payload;
      })

      .addCase(fetchShopProfile.rejected, (state, action) => {
        state.profileLoading = false;
        state.profileError = action.payload;
      })

      .addCase(updateShopProfile.fulfilled, (state, action) => {
        state.profile = action.payload;
      })

      .addCase(changeShopPassword.rejected, (state, action) => {
        state.profileError = action.payload;
      })

      .addCase(uploadShopLogo.fulfilled, (state, action) => {
        state.profile = action.payload;
      })

      .addCase(verifyShop.fulfilled, (state, action) => {
        state.verificationStatus =
          action.payload.status || "PENDING";
      });

    /* SHOP DISCOVERY */
    builder
      .addCase(fetchShops.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchShops.fulfilled, (state, action) => {
        state.loading = false;
        state.shops = action.payload.content || action.payload;
        state.pagination = {
          ...state.pagination,
          ...(action.payload.pagination || {}),
        };
      })

      .addCase(fetchShops.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchShopById.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchShopById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedShop = action.payload;
      })

      .addCase(fetchShopById.rejected, (state, action) => {
        state.loading = false;
        state.selectedShopError = action.payload;
      })

      .addCase(fetchNearbyShops.pending, (state) => {
        state.nearbyLoading = true;
      })

      .addCase(fetchNearbyShops.fulfilled, (state, action) => {
        state.nearbyLoading = false;
        state.nearbyShops = action.payload;
      })

      .addCase(fetchNearbyShops.rejected, (state, action) => {
        state.nearbyLoading = false;
        state.error = action.payload;
      })

      .addCase(searchShops.pending, (state) => {
        state.searchLoading = true;
      })

      .addCase(searchShops.fulfilled, (state, action) => {
        state.searchLoading = false;
        state.searchResults = action.payload;
      })

      .addCase(searchShops.rejected, (state, action) => {
        state.searchLoading = false;
        state.error = action.payload;
      })

      .addCase(fetchShopProducts.pending, (state) => {
        state.productsLoading = true;
      })

      .addCase(fetchShopProducts.fulfilled, (state, action) => {
        state.productsLoading = false;
        state.shopProducts =
          action.payload.content || action.payload;
      })

      .addCase(fetchShopProducts.rejected, (state, action) => {
        state.productsLoading = false;
        state.productsError = action.payload;
      });

    /* MANAGEMENT */
    builder
      .addCase(createShop.pending, (state) => {
        state.managementLoading = true;
      })

      .addCase(createShop.fulfilled, (state, action) => {
        state.managementLoading = false;
        state.shops.unshift(action.payload);
      })

      .addCase(createShop.rejected, (state, action) => {
        state.managementLoading = false;
        state.error = action.payload;
      })

      .addCase(updateShop.fulfilled, (state, action) => {
        const index = state.shops.findIndex(
          (shop) => shop.id === action.payload.id
        );

        if (index !== -1) {
          state.shops[index] = action.payload;
        }

        if (state.selectedShop?.id === action.payload.id) {
          state.selectedShop = action.payload;
        }
      })

      .addCase(deleteShop.fulfilled, (state, action) => {
        state.shops = state.shops.filter(
          (shop) => shop.id !== action.meta.arg
        );
      })

      .addCase(activateShop.fulfilled, (state, action) => {
        if (state.selectedShop) {
          state.selectedShop.status = action.payload.status;
        }
      })

      .addCase(suspendShop.fulfilled, (state, action) => {
        if (state.selectedShop) {
          state.selectedShop.status = action.payload.status;
        }
      });
  },
});

export const {
  setShopFilters,
  clearShopFilters,
  setSelectedShop,
  clearSelectedShop,
  clearShopErrors,
  clearShopSession,
} = shopSlice.actions;

export default shopSlice.reducer;