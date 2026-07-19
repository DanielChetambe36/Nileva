import { createSlice } from "@reduxjs/toolkit";

import { fetchShops, fetchShopById, fetchNearbyShops, searchShops, fetchShopProducts } from "./shopActions";

const initialState = {
    shops: [],
    nearbyShops: [],
    searchResults: [],
    selectedShop: null,
    shopProducts: [],
    pagination: {
        page: 1,
        limit: 12,
        total: 0,
        totalPages: 0
    },
    filters: {
        search: "",
        category: "",
        location: "",
        minRating: 0,
        maxDistance: null
    },
    loading: false,
    nearbyLoading: false,
    searchLoading: false,
    productsLoading: false,
    error: null,
    selectedShopError: null,
    productsError: null
};

const shopSlice = createSlice({
    name: "shops",
    initialState,
    reducers: {
        setShopFilters: ( state, action ) => {
            state.filters = {...state.filters, ...action.payload };
        },

        clearShopFilters: ( state ) => {
            state.filters = {
                search: "",
                category: "",
                location: "",
                minRating: 0,
                maxDistance: null
            };
        },

        setSelectedShop: ( state, action ) => {
            state.selectedShop = action.payload;
        },

        clearSelectedShop: ( state ) => {
            state.selectedShop = null; state.shopProducts = [];
        },

        clearShopError: ( state ) => {
            state.error = null;
            state.selectedShopError = null;
            state.productsError = null;
        }
    },

    extraReducers: ( builder ) => { builder

            /* Fetch Shops */
            .addCase( fetchShops.pending, (state) => {
                    state.loading = true;
                    state.error = null;
                }
            )

            .addCase( fetchShops.fulfilled, ( state, action ) => {
                    state.loading = false;
                    state.shops = action.payload.content || action.payload;
                    state.pagination = {...state.pagination, ...(action.payload.pagination || {} )
                    };
                }
            )

            .addCase( fetchShops.rejected, ( state, action ) => {
                    state.loading = false;
                    state.error = action.payload;
                }
            )

            /* Fetch Shop Details */
            .addCase( fetchShopById.pending, (state) => {
                    state.loading = true;
                    state.selectedShopError = null;
                }
            )

            .addCase( fetchShopById.fulfilled, ( state, action ) => {
                    state.loading = false;
                    state.selectedShop = action.payload;
                }
            )

            .addCase( fetchShopById.rejected, ( state, action ) => {
                    state.loading = false;
                    state.selectedShopError = action.payload;
                }
            )

            /* Nearby Shops */
            .addCase(
                fetchNearbyShops.pending, (state) => { state.nearbyLoading = true;}
            )

            .addCase(
                fetchNearbyShops.fulfilled, ( state, action ) => {
                    state.nearbyLoading = false;
                    state.nearbyShops = action.payload;

                }
            )

            .addCase(
                fetchNearbyShops.rejected, ( state, action ) => {
                    state.nearbyLoading = false;
                    state.error = action.payload;
                }
            )

            /* Search Shops */

            .addCase(
                searchShops.pending, (state) => {
                    state.searchLoading = true;
                }
            )

            .addCase( searchShops.fulfilled, ( state, action ) => {
                    state.searchLoading = false;
                    state.searchResults = action.payload;
                }
            )

            .addCase( searchShops.rejected, ( state, action ) => {
                    state.searchLoading = false;
                    state.error = action.payload;
                }
            )

            /* Shop Products */

            .addCase(
                fetchShopProducts.pending, (state) => {
                    state.productsLoading = true;
                    state.productsError = null;
                }
            )

            .addCase( fetchShopProducts.fulfilled, ( state, action ) => {
                    state.productsLoading = false;
                    state.shopProducts = action.payload.content || action.payload;
                }
            )

            .addCase(
                fetchShopProducts.rejected, ( state, action ) => {
                    state.productsLoading = false;
                    state.productsError = action.payload;
                }
            );
    }
});

export const { 
    setShopFilters, clearShopFilters, 
    setSelectedShop, clearSelectedShop, 
    clearShopError } = shopSlice.actions;

export default shopSlice.reducer;