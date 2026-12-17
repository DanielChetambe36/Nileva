import { createAsyncThunk } from "@reduxjs/toolkit";

import {
    getPromotionsAPI,
    getPromotionAPI,
    createPromotionAPI,
    updatePromotionAPI,
    deletePromotionAPI,
    getActivePromotionsAPI,
    getFeaturedPromotionsAPI,
    getPromotionsByProductAPI,
    getPromotionsByShopAPI,
    activatePromotionAPI,
    deactivatePromotionAPI,
    searchPromotionsAPI,
    getPromotionsByCategoryAPI,
    getExpiringPromotionsAPI,
} from "./promotionAPI";

/*
|--------------------------------------------------------------------------
| CRUD
|--------------------------------------------------------------------------
*/

export const fetchPromotions = createAsyncThunk(
    "promotion/fetchPromotions",
    async (params = {}, { rejectWithValue }) => {
        try {
            return await getPromotionsAPI(params);
        } catch (error) {
            return rejectWithValue(
                error.response?.data || error.message
            );
        }
    }
);

export const fetchPromotion = createAsyncThunk(
    "promotion/fetchPromotion",
    async (promotionId, { rejectWithValue }) => {
        try {
            return await getPromotionAPI(promotionId);
        } catch (error) {
            return rejectWithValue(
                error.response?.data || error.message
            );
        }
    }
);

export const createPromotion = createAsyncThunk(
    "promotion/createPromotion",
    async (promotionData, { rejectWithValue }) => {
        try {
            return await createPromotionAPI(promotionData);
        } catch (error) {
            return rejectWithValue(
                error.response?.data || error.message
            );
        }
    }
);

export const updatePromotion = createAsyncThunk(
    "promotion/updatePromotion",
    async ({ promotionId, promotionData }, { rejectWithValue }) => {
        try {
            return await updatePromotionAPI(
                promotionId,
                promotionData
            );
        } catch (error) {
            return rejectWithValue(
                error.response?.data || error.message
            );
        }
    }
);

export const deletePromotion = createAsyncThunk(
    "promotion/deletePromotion",
    async (promotionId, { rejectWithValue }) => {
        try {
            await deletePromotionAPI(promotionId);
            return promotionId;
        } catch (error) {
            return rejectWithValue(
                error.response?.data || error.message
            );
        }
    }
);

/*
|--------------------------------------------------------------------------
| Discovery
|--------------------------------------------------------------------------
*/

export const fetchActivePromotions = createAsyncThunk(
    "promotion/fetchActivePromotions",
    async (_, { rejectWithValue }) => {
        try {
            return await getActivePromotionsAPI();
        } catch (error) {
            return rejectWithValue(
                error.response?.data || error.message
            );
        }
    }
);

export const fetchFeaturedPromotions = createAsyncThunk(
    "promotion/fetchFeaturedPromotions",
    async (_, { rejectWithValue }) => {
        try {
            return await getFeaturedPromotionsAPI();
        } catch (error) {
            return rejectWithValue(
                error.response?.data || error.message
            );
        }
    }
);

export const fetchPromotionsByProduct = createAsyncThunk(
    "promotion/fetchPromotionsByProduct",
    async (productId, { rejectWithValue }) => {
        try {
            return await getPromotionsByProductAPI(productId);
        } catch (error) {
            return rejectWithValue(
                error.response?.data || error.message
            );
        }
    }
);

export const fetchPromotionsByShop = createAsyncThunk(
    "promotion/fetchPromotionsByShop",
    async (shopId, { rejectWithValue }) => {
        try {
            return await getPromotionsByShopAPI(shopId);
        } catch (error) {
            return rejectWithValue(
                error.response?.data || error.message
            );
        }
    }
);

/*
|--------------------------------------------------------------------------
| Status
|--------------------------------------------------------------------------
*/

export const activatePromotion = createAsyncThunk(
    "promotion/activatePromotion",
    async (promotionId, { rejectWithValue }) => {
        try {
            return await activatePromotionAPI(promotionId);
        } catch (error) {
            return rejectWithValue(
                error.response?.data || error.message
            );
        }
    }
);

export const deactivatePromotion = createAsyncThunk(
    "promotion/deactivatePromotion",
    async (promotionId, { rejectWithValue }) => {
        try {
            return await deactivatePromotionAPI(promotionId);
        } catch (error) {
            return rejectWithValue(
                error.response?.data || error.message
            );
        }
    }
);

/*
|--------------------------------------------------------------------------
| Search & Filters
|--------------------------------------------------------------------------
*/

export const searchPromotions = createAsyncThunk(
    "promotion/searchPromotions",
    async (keyword, { rejectWithValue }) => {
        try {
            return await searchPromotionsAPI(keyword);
        } catch (error) {
            return rejectWithValue(
                error.response?.data || error.message
            );
        }
    }
);

export const fetchPromotionsByCategory = createAsyncThunk(
    "promotion/fetchPromotionsByCategory",
    async (category, { rejectWithValue }) => {
        try {
            return await getPromotionsByCategoryAPI(category);
        } catch (error) {
            return rejectWithValue(
                error.response?.data || error.message
            );
        }
    }
);

export const fetchExpiringPromotions = createAsyncThunk(
    "promotion/fetchExpiringPromotions",
    async (_, { rejectWithValue }) => {
        try {
            return await getExpiringPromotionsAPI();
        } catch (error) {
            return rejectWithValue(
                error.response?.data || error.message
            );
        }
    }
);