import { createSlice } from "@reduxjs/toolkit";

import {
    fetchPromotions,
    fetchPromotion,
    createPromotion,
    updatePromotion,
    deletePromotion,
    fetchActivePromotions,
    fetchFeaturedPromotions,
    fetchPromotionsByProduct,
    fetchPromotionsByShop,
    activatePromotion,
    deactivatePromotion,
    searchPromotions,
    fetchPromotionsByCategory,
    fetchExpiringPromotions,
} from "./promotionActions";

const initialState = {
    promotions: [],
    promotion: null,

    activePromotions: [],
    featuredPromotions: [],
    productPromotions: [],
    shopPromotions: [],

    searchResults: [],
    categoryPromotions: [],
    expiringPromotions: [],

    pagination: null,
    filters: {},

    loading: false,
    success: false,
    error: null,
};

const promotionSlice = createSlice({
    name: "promotion",

    initialState,

    reducers: {
        clearPromotion(state) {
            state.promotion = null;
        },

        clearSearchResults(state) {
            state.searchResults = [];
        },

        clearPromotionError(state) {
            state.error = null;
        },

        clearPromotionSuccess(state) {
            state.success = false;
        },

        resetPromotionState(state) {
            Object.assign(state, initialState);
        },
    },

    extraReducers: (builder) => {

        /*
        |--------------------------------------------------------------------------
        | Fetch Promotions
        |--------------------------------------------------------------------------
        */

        builder
            .addCase(fetchPromotions.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchPromotions.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;

                if (Array.isArray(action.payload)) {
                    state.promotions = action.payload;
                } else {
                    state.promotions = action.payload.content || [];
                    state.pagination = action.payload.page || null;
                }
            })
            .addCase(fetchPromotions.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        /*
        |--------------------------------------------------------------------------
        | Fetch Promotion
        |--------------------------------------------------------------------------
        */

        builder
            .addCase(fetchPromotion.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchPromotion.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;
                state.promotion = action.payload;
            })
            .addCase(fetchPromotion.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        /*
        |--------------------------------------------------------------------------
        | Create Promotion
        |--------------------------------------------------------------------------
        */

        builder
            .addCase(createPromotion.pending, (state) => {
                state.loading = true;
            })
            .addCase(createPromotion.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;

                state.promotions.unshift(action.payload);
                state.promotion = action.payload;
            })
            .addCase(createPromotion.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        /*
        |--------------------------------------------------------------------------
        | Update Promotion
        |--------------------------------------------------------------------------
        */

        builder
            .addCase(updatePromotion.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;

                state.promotion = action.payload;

                const index = state.promotions.findIndex(
                    p => p.id === action.payload.id
                );

                if (index !== -1) {
                    state.promotions[index] = action.payload;
                }
            });

        /*
        |--------------------------------------------------------------------------
        | Delete Promotion
        |--------------------------------------------------------------------------
        */

        builder
            .addCase(deletePromotion.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;

                state.promotions = state.promotions.filter(
                    promotion => promotion.id !== action.payload
                );

                if (state.promotion?.id === action.payload) {
                    state.promotion = null;
                }
            });

        /*
        |--------------------------------------------------------------------------
        | Active Promotions
        |--------------------------------------------------------------------------
        */

        builder.addCase(fetchActivePromotions.fulfilled, (state, action) => {
            state.activePromotions = action.payload;
        });

        /*
        |--------------------------------------------------------------------------
        | Featured Promotions
        |--------------------------------------------------------------------------
        */

        builder.addCase(fetchFeaturedPromotions.fulfilled, (state, action) => {
            state.featuredPromotions = action.payload;
        });

        /*
        |--------------------------------------------------------------------------
        | Product Promotions
        |--------------------------------------------------------------------------
        */

        builder.addCase(fetchPromotionsByProduct.fulfilled, (state, action) => {
            state.productPromotions = action.payload;
        });

        /*
        |--------------------------------------------------------------------------
        | Shop Promotions
        |--------------------------------------------------------------------------
        */

        builder.addCase(fetchPromotionsByShop.fulfilled, (state, action) => {
            state.shopPromotions = action.payload;
        });

        /*
        |--------------------------------------------------------------------------
        | Search
        |--------------------------------------------------------------------------
        */

        builder.addCase(searchPromotions.fulfilled, (state, action) => {
            state.searchResults = action.payload;
        });

        /*
        |--------------------------------------------------------------------------
        | Category
        |--------------------------------------------------------------------------
        */

        builder.addCase(fetchPromotionsByCategory.fulfilled, (state, action) => {
            state.categoryPromotions = action.payload;
        });

        /*
        |--------------------------------------------------------------------------
        | Expiring
        |--------------------------------------------------------------------------
        */

        builder.addCase(fetchExpiringPromotions.fulfilled, (state, action) => {
            state.expiringPromotions = action.payload;
        });

        /*
        |--------------------------------------------------------------------------
        | Activate
        |--------------------------------------------------------------------------
        */

        builder.addCase(activatePromotion.fulfilled, (state, action) => {

            state.success = true;

            const updated = action.payload;

            state.promotions = state.promotions.map((promotion) =>
                promotion.id === updated.id ? updated : promotion
            );

            if (state.promotion?.id === updated.id) {
                state.promotion = updated;
            }
        });

        /*
        |--------------------------------------------------------------------------
        | Deactivate
        |--------------------------------------------------------------------------
        */

        builder.addCase(deactivatePromotion.fulfilled, (state, action) => {

            state.success = true;

            const updated = action.payload;

            state.promotions = state.promotions.map((promotion) =>
                promotion.id === updated.id ? updated : promotion
            );

            if (state.promotion?.id === updated.id) {
                state.promotion = updated;
            }
        });

        /*
        |--------------------------------------------------------------------------
        | Generic Matchers
        |--------------------------------------------------------------------------
        */

        builder
            .addMatcher(
                (action) =>
                    action.type.startsWith("promotion/") &&
                    action.type.endsWith("/pending"),
                (state) => {
                    state.loading = true;
                    state.error = null;
                }
            )
            .addMatcher(
                (action) =>
                    action.type.startsWith("promotion/") &&
                    action.type.endsWith("/fulfilled"),
                (state) => {
                    state.loading = false;
                }
            )
            .addMatcher(
                (action) =>
                    action.type.startsWith("promotion/") &&
                    action.type.endsWith("/rejected"),
                (state, action) => {
                    state.loading = false;
                    state.error = action.payload || action.error?.message;
                }
            );
    },
});

export const {
    clearPromotion,
    clearPromotionError,
    clearPromotionSuccess,
    clearSearchResults,
    resetPromotionState,
} = promotionSlice.actions;

export default promotionSlice.reducer;