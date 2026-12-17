const BASE_URL = "http://localhost:8080/api/products";

/**
 * Fetch a single product
 */
export const getProductById = async (productId) => {
  const response = await fetch(`${BASE_URL}/${productId}`);

  if (!response.ok) {
    throw new Error("Unable to load product.");
  }

  return response.json();
};

/**
 * Fetch product reviews
 */
export const getProductReviews = async (productId) => {
  const response = await fetch(`${BASE_URL}/${productId}/reviews`);

  if (!response.ok) {
    throw new Error("Unable to load reviews.");
  }

  return response.json();
};

/**
 * Fetch product variants
 */
export const getProductVariants = async (productId) => {
  const response = await fetch(`${BASE_URL}/${productId}/variants`);

  if (!response.ok) {
    throw new Error("Unable to load variants.");
  }

  return response.json();
};

/**
 * Fetch product stock
 */
export const getProductStock = async (productId) => {
  const response = await fetch(`${BASE_URL}/${productId}/stock`);

  if (!response.ok) {
    throw new Error("Unable to load stock.");
  }

  return response.json();
};

/**
 * Fetch sellers for a product
 */
export const getProductSellers = async (productId) => {
  const response = await fetch(`${BASE_URL}/${productId}/sellers`);

  if (!response.ok) {
    throw new Error("Unable to load sellers.");
  }

  return response.json();
};

/**
 * Fetch related products
 */
export const getRelatedProducts = async (productId) => {
  const response = await fetch(`${BASE_URL}/${productId}/related`);

  if (!response.ok) {
    throw new Error("Unable to load related products.");
  }

  return response.json();
};

/**
 * Fetch frequently bought together products
 */
export const getFrequentlyBoughtTogether = async (productId) => {
  const response = await fetch(
    `${BASE_URL}/${productId}/frequently-bought`
  );

  if (!response.ok) {
    throw new Error("Unable to load recommendations.");
  }

  return response.json();
};