import apiClient from "../../../services/apiClient";

/* SHOP AUTHENTICATION */
/* Register Shop */
export const registerShopAPI = async (shopData) => {
  const response = await apiClient.post("/shops/auth/register", shopData);
  return response.data;
};

/* Shop Login */
export const loginShopAPI = async (credentials) => {
  const response = await apiClient.post("/shops/auth/login", credentials);
  return response.data;
};

/* Logout Shop */
export const logoutShopAPI = async () => {
  const response = await apiClient.post("/shops/auth/logout");
  return response.data;
};

/* Refresh Access Token */
export const refreshShopTokenAPI = async (refreshToken) => {
  const response = await apiClient.post("/shops/auth/refresh", {
    refreshToken,
  });

  return response.data;
};

/* SHOP PROFILE */
/* Get Current Shop Profile */
export const fetchShopProfileAPI = async () => {
  const response = await apiClient.get("/shops/profile");
  return response.data;
};

/* Update Shop Profile */
export const updateShopProfileAPI = async (shopData) => {
  const response = await apiClient.put("/shops/profile", shopData);
  return response.data;
};

/* Change Password */
export const changeShopPasswordAPI = async (passwordData) => {
  const response = await apiClient.put(
    "/shops/profile/password",
    passwordData
  );

  return response.data;
};

/* Upload Shop Logo */
export const uploadShopLogoAPI = async (formData) => {
  const response = await apiClient.post(
    "/shops/profile/logo",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

/* Verify Shop */
export const verifyShopAPI = async (verificationData) => {
  const response = await apiClient.post(
    "/shops/profile/verify",
    verificationData
  );

  return response.data;
};

/* SHOP DISCOVERY */
/* Get All Shops */
export const fetchShopsAPI = async (params = {}) => {
  const response = await apiClient.get("/shops", {
    params,
  });

  return response.data;
};

/* Get Shop By ID */
export const fetchShopByIdAPI = async (shopId) => {
  const response = await apiClient.get(`/shops/${shopId}`);
  return response.data;
};

/* Nearby Shops */
export const fetchNearbyShopsAPI = async ({latitude, longitude, radius = 10, }) => {
  const response = await apiClient.get("/shops/nearby", {
    params: { latitude, longitude, radius, },
  });
  return response.data;
};

/* Search Shops */
export const searchShopsAPI = async (searchTerm) => {
  const response = await apiClient.get("/shops/search", {
    params: {
      query: searchTerm,
    },
  });

  return response.data;
};

/* Get Shop Products */
export const fetchShopProductsAPI = async ( shopId, params = {} ) => {
  const response = await apiClient.get(
    `/shops/${shopId}/products`,
    {
      params,
    }
  );

  return response.data;
};

/* SHOP MANAGEMENT */
/* Create Shop */
export const createShopAPI = async (shopData) => {
  const response = await apiClient.post("/shops", shopData);
  return response.data;
};

/* Update Shop */
export const updateShopAPI = async (shopId, shopData) => {
  const response = await apiClient.put(
    `/shops/${shopId}`,
    shopData
  );
  return response.data;
};

/* Delete Shop */
export const deleteShopAPI = async (shopId) => {
  const response = await apiClient.delete(`/shops/${shopId}`);
  return response.data;
};

/* Activate Shop */
export const activateShopAPI = async (shopId) => {
  const response = await apiClient.patch(
    `/shops/${shopId}/activate`
  );

  return response.data;
};

/* Suspend Shop */
export const suspendShopAPI = async (shopId) => {
  const response = await apiClient.patch(
    `/shops/${shopId}/suspend`
  );

  return response.data;
};