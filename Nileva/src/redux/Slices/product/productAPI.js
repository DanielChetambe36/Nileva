const BASE_URL = "http://localhost:8080/api/products";

/**
 * Fetch all products
 */
export const getProducts = async () => {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch products.");
  }

  return response.json();
};

/**
 * Fetch product by ID
 */
export const getProductById = async (id) => {
  const response = await fetch(`${BASE_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Product not found.");
  }

  return response.json();
};

/**
 * Search products
 */
export const searchProducts = async (keyword) => {
  const response = await fetch(
    `${BASE_URL}/search?keyword=${encodeURIComponent(keyword)}`
  );

  if (!response.ok) {
    throw new Error("Search failed.");
  }

  return response.json();
};

/**
 * Fetch categories
 */
export const getCategories = async () => {
  const response = await fetch(`${BASE_URL}/categories`);

  if (!response.ok) {
    throw new Error("Failed to load categories.");
  }

  return response.json();
};

/**
 * Fetch brands
 */
export const getBrands = async () => {
  const response = await fetch(`${BASE_URL}/brands`);

  if (!response.ok) {
    throw new Error("Failed to load brands.");
  }

  return response.json();
};

/**
 * Featured products
 */
export const getFeaturedProducts = async () => {
  const response = await fetch(`${BASE_URL}/featured`);

  if (!response.ok) {
    throw new Error("Failed to fetch featured products.");
  }

  return response.json();
};

/**
 * Trending products
 */
export const getTrendingProducts = async () => {
  const response = await fetch(`${BASE_URL}/trending`);

  if (!response.ok) {
    throw new Error("Failed to fetch trending products.");
  }

  return response.json();
};

/**
 * Recommended products
 */
export const getRecommendedProducts = async () => {
  const response = await fetch(`${BASE_URL}/recommended`);

  if (!response.ok) {
    throw new Error("Failed to fetch recommendations.");
  }

  return response.json();
};