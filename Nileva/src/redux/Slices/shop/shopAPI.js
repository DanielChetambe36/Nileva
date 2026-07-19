import apiClient from "../../services/apiClient";

/*
|--------------------------------------------------------------------------
| Get All Shops
|--------------------------------------------------------------------------
*/

export const fetchShopsAPI = async (params = {}) => {
    const response = await apiClient.get( "/shops", {  params } );
    return response.data;
};

/*
|--------------------------------------------------------------------------
| Get Shop By ID
|--------------------------------------------------------------------------
*/

export const fetchShopByIdAPI = async ( shopId ) => {
    const response = await apiClient.get( `/shops/${shopId}` );
    return response.data;

};

/*
|--------------------------------------------------------------------------
| Get Nearby Shops
|--------------------------------------------------------------------------
*/
export const fetchNearbyShopsAPI = async ({ latitude, longitude, radius = 10 }) => {
    const response = await apiClient.get( "/shops/nearby", {
            params: { latitude, longitude, radius }  } );
    return response.data;
};

/*
|--------------------------------------------------------------------------
| Search Shops
|--------------------------------------------------------------------------
*/

export const searchShopsAPI = async ( searchTerm ) => {
    const response = await apiClient.get( "/shops/search", {
            params: { query: searchTerm  } } );
    return response.data;
};

/*
|--------------------------------------------------------------------------
| Get Shop Products
|--------------------------------------------------------------------------
*/
export const fetchShopProductsAPI = async ( shopId, params = {} ) => {
    const response = await apiClient.get( `/shops/${shopId}/products`, { params } );
    return response.data;

};