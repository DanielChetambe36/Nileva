const BASE_URL = "http://localhost:8080/api/cart";

/**
 * Generic request helper
 */
const request = async (url, options = {}) => {
  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const error =
      await response.json().catch(() => ({}));

    throw new Error(
      error.message || "Cart request failed."
    );
  }

  return response.json();
};