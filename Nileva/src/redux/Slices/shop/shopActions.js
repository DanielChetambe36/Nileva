import { createAsyncThunk } from "@reduxjs/toolkit";

import { fetchShopsAPI, fetchShopByIdAPI, fetchNearbyShopsAPI, searchShopsAPI, fetchShopProductsAPI } from "./shopAPI";

/*
|--------------------------------------------------------------------------
| Fetch Shops
|--------------------------------------------------------------------------
*/

export const fetchShops = createAsyncThunk(
    "shops/fetchShops",

    async ( params, { rejectWithValue } ) => {
        try {
            return await fetchShopsAPI(  params );
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||  "Failed to fetch shops" );
        }
    }
);

/*
|--------------------------------------------------------------------------
| Fetch Shop Details
|--------------------------------------------------------------------------
*/

export const fetchShopById = createAsyncThunk(
    "shops/fetchShopById",

    async ( shopId, { rejectWithValue } ) => {
        try {
            return await fetchShopByIdAPI( shopId );
        } catch (error) {
            return rejectWithValue( error.response?.data?.message || "Failed to fetch shop details" );
        }
    }
);

/*
|--------------------------------------------------------------------------
| Fetch Nearby Shops
|--------------------------------------------------------------------------
*/

export const fetchNearbyShops = createAsyncThunk(
    "shops/fetchNearbyShops",

    async ( location, { rejectWithValue } ) => {
        try { return await fetchNearbyShopsAPI( location ); }
        catch (error) {
            return rejectWithValue( error.response?.data?.message || "Failed to fetch nearby shops" );
        }
    }
);

/*
|--------------------------------------------------------------------------
| Search Shops
|--------------------------------------------------------------------------
*/

export const searchShops = createAsyncThunk(
    "shops/searchShops",

    async ( searchTerm, { rejectWithValue } ) => {
        try { return await searchShopsAPI( searchTerm ); }
        catch (error) { return rejectWithValue( error.response?.data?.message ||
                "Failed to search shops" );
        }
    }
);

/*
|--------------------------------------------------------------------------
| Fetch Shop Products
|--------------------------------------------------------------------------
*/
export const fetchShopProducts = createAsyncThunk(
    "shops/fetchShopProducts",

    async ( { shopId, params }, { rejectWithValue } ) => {
        try {
            return await fetchShopProductsAPI( shopId, params );
        } catch (error) {
            return rejectWithValue( error.response?.data?.message ||
                "Failed to fetch shop products" ); }
    }
);