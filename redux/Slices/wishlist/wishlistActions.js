import { createAsyncThunk } from "@reduxjs/toolkit";

import {

    getWishlist,

    addWishlistItem,

    removeWishlistItem,

    clearWishlist,

    saveForLater,

    removeSavedItem,

    followShop,

    unfollowShop,

    followBrand,

    unfollowBrand,

    updatePriceAlert,

    updateStockAlert,

    addRecentlyViewed,

    getRecentlyViewed

} from "./wishlistAPI";

/*
|--------------------------------------------------------------------------
| Wishlist
|--------------------------------------------------------------------------
*/

export const fetchWishlist = createAsyncThunk(
    "wishlist/fetchWishlist",

    async (_, { rejectWithValue }) => {

        try {

            return await getWishlist();

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }
);

export const addWishlistItemAction = createAsyncThunk(
    "wishlist/addItem",

    async (item, { rejectWithValue }) => {

        try {

            return await addWishlistItem(item);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }
);

export const removeWishlistItemAction = createAsyncThunk(
    "wishlist/removeItem",

    async (wishlistItemId, { rejectWithValue }) => {

        try {

            await removeWishlistItem(wishlistItemId);

            return wishlistItemId;

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }
);

export const clearWishlistAction = createAsyncThunk(
    "wishlist/clear",

    async (_, { rejectWithValue }) => {

        try {

            await clearWishlist();

            return true;

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }
);

/*
|--------------------------------------------------------------------------
| Save For Later
|--------------------------------------------------------------------------
*/

export const saveItemForLaterAction = createAsyncThunk(
    "wishlist/saveForLater",

    async (item, { rejectWithValue }) => {

        try {

            return await saveForLater(item);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }
);

export const removeSavedItemAction = createAsyncThunk(
    "wishlist/removeSavedItem",

    async (savedItemId, { rejectWithValue }) => {

        try {

            await removeSavedItem(savedItemId);

            return savedItemId;

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }
);

/*
|--------------------------------------------------------------------------
| Shops
|--------------------------------------------------------------------------
*/

export const followShopAction = createAsyncThunk(
    "wishlist/followShop",

    async (shopId, { rejectWithValue }) => {

        try {

            return await followShop(shopId);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }
);

export const unfollowShopAction = createAsyncThunk(
    "wishlist/unfollowShop",

    async (shopId, { rejectWithValue }) => {

        try {

            return await unfollowShop(shopId);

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

export const followBrandAction = createAsyncThunk(
    "wishlist/followBrand",

    async (brandId, { rejectWithValue }) => {

        try {

            return await followBrand(brandId);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }
);

export const unfollowBrandAction = createAsyncThunk(
    "wishlist/unfollowBrand",

    async (brandId, { rejectWithValue }) => {

        try {

            return await unfollowBrand(brandId);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }
);

/*
|--------------------------------------------------------------------------
| Alerts
|--------------------------------------------------------------------------
*/

export const togglePriceAlertAction = createAsyncThunk(
    "wishlist/priceAlert",

    async ({ wishlistItemId, enabled }, { rejectWithValue }) => {

        try {

            return await updatePriceAlert(
                wishlistItemId,
                enabled
            );

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }
);

export const toggleStockAlertAction = createAsyncThunk(
    "wishlist/stockAlert",

    async ({ wishlistItemId, enabled }, { rejectWithValue }) => {

        try {

            return await updateStockAlert(
                wishlistItemId,
                enabled
            );

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }
);

/*
|--------------------------------------------------------------------------
| Recently Viewed
|--------------------------------------------------------------------------
*/

export const addRecentlyViewedAction = createAsyncThunk(
    "wishlist/addRecentlyViewed",

    async (productId, { rejectWithValue }) => {

        try {

            return await addRecentlyViewed(productId);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }
);

export const fetchRecentlyViewed = createAsyncThunk(
    "wishlist/fetchRecentlyViewed",

    async (_, { rejectWithValue }) => {

        try {

            return await getRecentlyViewed();

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }
);