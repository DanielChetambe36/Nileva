// src/redux/product/productAPI.js

import apiClient from "../../services/apiClient";

const BASE_URL = "/products";

/* ============================================================
   PRODUCER PRODUCT MANAGEMENT
   (Producer/Admin Only)
============================================================ */

/**
 * Create Product
 */
export const createProductAPI = async (productData) => {
  const { data } = await apiClient.post(BASE_URL, productData);
  return data;
};

/**
 * Update Product
 */
export const updateProductAPI = async (productId, productData) => {
  const { data } = await apiClient.put(
    `${BASE_URL}/${productId}`,
    productData
  );

  return data;
};

/**
 * Delete Product
 */
export const deleteProductAPI = async (productId) => {
  const { data } = await apiClient.delete(`${BASE_URL}/${productId}`);
  return data;
};

/**
 * Publish Product
 */
export const publishProductAPI = async (productId) => {
  const { data } = await apiClient.patch(
    `${BASE_URL}/${productId}/publish`
  );

  return data;
};

/**
 * Archive Product
 */
export const archiveProductAPI = async (productId) => {
  const { data } = await apiClient.patch(
    `${BASE_URL}/${productId}/archive`
  );

  return data;
};

/**
 * Upload Product Images
 */
export const uploadProductImagesAPI = async (
  productId,
  formData
) => {
  const { data } = await apiClient.post(
    `${BASE_URL}/${productId}/images`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return data;
};

/**
 * Delete Product Image
 */
export const deleteProductImageAPI = async (
  productId,
  imageId
) => {
  const { data } = await apiClient.delete(
    `${BASE_URL}/${productId}/images/${imageId}`
  );

  return data;
};

/**
 * Producer Products
 */
export const getMyProductsAPI = async () => {
  const { data } = await apiClient.get(
    `${BASE_URL}/my-products`
  );

  return data;
};

/* ============================================================
   PRODUCT DISCOVERY
   (Everyone)
============================================================ */

/**
 * Browse Products
 */
export const getProductsAPI = async (params = {}) => {
  const { data } = await apiClient.get(BASE_URL, {
    params,
  });

  return data;
};

/**
 * Product Details
 */
export const getProductByIdAPI = async (productId) => {
  const { data } = await apiClient.get(
    `${BASE_URL}/${productId}`
  );

  return data;
};

/**
 * Search Products
 */
export const searchProductsAPI = async (keyword) => {
  const { data } = await apiClient.get(
    `${BASE_URL}/search`,
    {
      params: {
        keyword,
      },
    }
  );

  return data;
};

/**
 * Featured Products
 */
export const getFeaturedProductsAPI = async () => {
  const { data } = await apiClient.get(
    `${BASE_URL}/featured`
  );

  return data;
};

/**
 * Trending Products
 */
export const getTrendingProductsAPI = async () => {
  const { data } = await apiClient.get(
    `${BASE_URL}/trending`
  );

  return data;
};

/**
 * Recommended Products
 */
export const getRecommendedProductsAPI = async () => {
  const { data } = await apiClient.get(
    `${BASE_URL}/recommended`
  );

  return data;
};

/**
 * New Arrivals
 */
export const getNewArrivalsAPI = async () => {
  const { data } = await apiClient.get(
    `${BASE_URL}/new-arrivals`
  );

  return data;
};

/**
 * Product Categories
 */
export const getCategoriesAPI = async () => {
  const { data } = await apiClient.get(
    `${BASE_URL}/categories`
  );

  return data;
};

/**
 * Product Brands
 */
export const getBrandsAPI = async () => {
  const { data } = await apiClient.get(
    `${BASE_URL}/brands`
  );

  return data;
};

/**
 * Products by Category
 */
export const getProductsByCategoryAPI = async (
  categoryId
) => {
  const { data } = await apiClient.get(
    `${BASE_URL}/category/${categoryId}`
  );

  return data;
};

/**
 * Products by Brand
 */
export const getProductsByBrandAPI = async (
  brandId
) => {
  const { data } = await apiClient.get(
    `${BASE_URL}/brand/${brandId}`
  );

  return data;
};

/**
 * Lookup Product by Barcode
 */
export const getProductByBarcodeAPI = async (
  barcode
) => {
  const { data } = await apiClient.get(
    `${BASE_URL}/barcode/${barcode}`
  );

  return data;
};

/**
 * Lookup Product by SKU
 */
export const getProductBySkuAPI = async (sku) => {
  const { data } = await apiClient.get(
    `${BASE_URL}/sku/${sku}`
  );

  return data;
};

/**
 * Similar Products
 */
export const getSimilarProductsAPI = async (
  productId
) => {
  const { data } = await apiClient.get(
    `${BASE_URL}/${productId}/similar`
  );

  return data;
};

/**
 * Product Reviews
 */
export const getProductReviewsAPI = async (
  productId
) => {
  const { data } = await apiClient.get(
    `${BASE_URL}/${productId}/reviews`
  );

  return data;
};

/**
 * Product Rating
 */
export const getProductRatingAPI = async (
  productId
) => {
  const { data } = await apiClient.get(
    `${BASE_URL}/${productId}/rating`
  );

  return data;
};

/**
 * Product Specifications
 */
export const getProductSpecificationsAPI = async (
  productId
) => {
  const { data } = await apiClient.get(
    `${BASE_URL}/${productId}/specifications`
  );

  return data;
};

/**
 * Product Images
 */
export const getProductImagesAPI = async (
  productId
) => {
  const { data } = await apiClient.get(
    `${BASE_URL}/${productId}/images`
  );

  return data;
};