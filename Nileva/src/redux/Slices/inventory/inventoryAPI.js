import apiClient from "../../apiClient";

/*
|--------------------------------------------------------------------------
| Inventory API
|--------------------------------------------------------------------------
*/

export const getInventoriesAPI = (params = {}) =>
  apiClient.get("/inventory", { params });

export const getInventoryAPI = (inventoryId) =>
  apiClient.get(`/inventory/${inventoryId}`);

export const getInventoryByProductAPI = (productId) =>
  apiClient.get(`/inventory/product/${productId}`);

export const getInventoryByShopAPI = (shopId) =>
  apiClient.get(`/inventory/shop/${shopId}`);

export const createInventoryAPI = (data) =>
  apiClient.post("/inventory", data);

export const updateInventoryAPI = (inventoryId, data) =>
  apiClient.put(`/inventory/${inventoryId}`, data);

export const deleteInventoryAPI = (inventoryId) =>
  apiClient.delete(`/inventory/${inventoryId}`);

/*
|--------------------------------------------------------------------------
| Stock Operations
|--------------------------------------------------------------------------
*/

export const increaseStockAPI = (inventoryId, quantity) =>
  apiClient.post(`/inventory/${inventoryId}/increase`, { quantity });

export const decreaseStockAPI = (inventoryId, quantity) =>
  apiClient.post(`/inventory/${inventoryId}/decrease`, { quantity });

export const reserveStockAPI = (inventoryId, quantity) =>
  apiClient.post(`/inventory/${inventoryId}/reserve`, { quantity });

export const releaseReservedStockAPI = (inventoryId, quantity) =>
  apiClient.post(`/inventory/${inventoryId}/release`, { quantity });

export const adjustStockAPI = (inventoryId, quantity, reason) =>
  apiClient.post(`/inventory/${inventoryId}/adjust`, {
    quantity,
    reason,
  });

export const getLowStockAPI = () =>
  apiClient.get("/inventory/low-stock");