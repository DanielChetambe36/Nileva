import apiClient from "../../services/apiClient";

const BASE_URL = "/promotions";

/*
|--------------------------------------------------------------------------
| Promotion CRUD
|--------------------------------------------------------------------------
*/

export const getPromotionsAPI = async (params = {}) => {
    const response = await apiClient.get(BASE_URL, { params });
    return response.data;
};

export const getPromotionAPI = async (promotionId) => {
    const response = await apiClient.get(`${BASE_URL}/${promotionId}`);
    return response.data;
};

export const createPromotionAPI = async (promotionData) => {
    const response = await apiClient.post(BASE_URL, promotionData);
    return response.data;
};

export const updatePromotionAPI = async (promotionId, promotionData) => {
    const response = await apiClient.put(
        `${BASE_URL}/${promotionId}`,
        promotionData
    );
    return response.data;
};

export const deletePromotionAPI = async (promotionId) => {
    const response = await apiClient.delete(
        `${BASE_URL}/${promotionId}`
    );
    return response.data;
};

/*
|--------------------------------------------------------------------------
| Promotion Discovery
|--------------------------------------------------------------------------
*/

export const getActivePromotionsAPI = async () => {
    const response = await apiClient.get(`${BASE_URL}/active`);
    return response.data;
};

export const getFeaturedPromotionsAPI = async () => {
    const response = await apiClient.get(`${BASE_URL}/featured`);
    return response.data;
};

export const getPromotionsByProductAPI = async (productId) => {
    const response = await apiClient.get(
        `${BASE_URL}/product/${productId}`
    );
    return response.data;
};

export const getPromotionsByShopAPI = async (shopId) => {
    const response = await apiClient.get(
        `${BASE_URL}/shop/${shopId}`
    );
    return response.data;
};

/*
|--------------------------------------------------------------------------
| Promotion Status
|--------------------------------------------------------------------------
*/

export const activatePromotionAPI = async (promotionId) => {
    const response = await apiClient.post(
        `${BASE_URL}/${promotionId}/activate`
    );
    return response.data;
};

export const deactivatePromotionAPI = async (promotionId) => {
    const response = await apiClient.post(
        `${BASE_URL}/${promotionId}/deactivate`
    );
    return response.data;
};

/*
|--------------------------------------------------------------------------
| Promotion Search & Filters (Optional)
|--------------------------------------------------------------------------
*/

export const searchPromotionsAPI = async (keyword) => {
    const response = await apiClient.get(
        `${BASE_URL}/search`,
        {
            params: { keyword }
        }
    );
    return response.data;
};

export const getPromotionsByCategoryAPI = async (category) => {
    const response = await apiClient.get(
        `${BASE_URL}/category/${category}`
    );
    return response.data;
};

export const getExpiringPromotionsAPI = async () => {
    const response = await apiClient.get(
        `${BASE_URL}/expiring`
    );
    return response.data;
};

/**
 * promotion-service
│
├── controller
│   ├── PromotionController.java
│   └── PromotionDiscoveryController.java
│
├── service
│   ├── PromotionService.java
│   └── PromotionServiceImpl.java
│
├── repository
│   └── PromotionRepository.java
│
├── entity
│   └── Promotion.java
│
├── dto
│   ├── PromotionRequest.java
│   ├── PromotionResponse.java
│   └── PromotionSummaryResponse.java
│
├── mapper
│   └── PromotionMapper.java
│
├── enums
│   ├── PromotionStatus.java
│   └── PromotionCategory.java
│
├── exception
│   └── PromotionNotFoundException.java
│
└── config
 */