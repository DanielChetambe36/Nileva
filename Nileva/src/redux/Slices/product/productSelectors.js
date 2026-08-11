// src/redux/product/productSelectors.js

/* ==========================================================
   ROOT SELECTOR
========================================================== */

export const selectProductState = (state) => state.product;

/* ==========================================================
   GENERAL
========================================================== */

export const selectProductLoading = (state) => state.product.loading;

export const selectProductError = (state) => state.product.error;

export const selectProductSuccess = (state) => state.product.success;

/* ==========================================================
   PRODUCT COLLECTIONS
========================================================== */

export const selectProducts = (state) => state.product.products;

export const selectMyProducts = (state) => state.product.myProducts;

export const selectFeaturedProducts = (state) =>
  state.product.featuredProducts;

export const selectTrendingProducts = (state) =>
  state.product.trendingProducts;

export const selectRecommendedProducts = (state) =>
  state.product.recommendedProducts;

export const selectNewArrivals = (state) =>
  state.product.newArrivals;

export const selectSearchResults = (state) =>
  state.product.searchResults;

export const selectCategoryProducts = (state) =>
  state.product.categoryProducts;

export const selectBrandProducts = (state) =>
  state.product.brandProducts;

export const selectSimilarProducts = (state) =>
  state.product.similarProducts;

/* ==========================================================
   SINGLE PRODUCT
========================================================== */

export const selectSelectedProduct = (state) =>
  state.product.selectedProduct;

export const selectBarcodeProduct = (state) =>
  state.product.barcodeProduct;

export const selectSkuProduct = (state) =>
  state.product.skuProduct;

/* ==========================================================
   PRODUCT DETAILS
========================================================== */

export const selectProductReviews = (state) =>
  state.product.reviews;

export const selectProductRating = (state) =>
  state.product.rating;

export const selectProductSpecifications = (state) =>
  state.product.specifications;

export const selectProductImages = (state) =>
  state.product.images;

/* ==========================================================
   METADATA
========================================================== */

export const selectCategories = (state) =>
  state.product.categories;

export const selectBrands = (state) =>
  state.product.brands;

/* ==========================================================
   PAGINATION
========================================================== */

export const selectProductPage = (state) =>
  state.product.page;

export const selectProductSize = (state) =>
  state.product.size;

export const selectProductTotalPages = (state) =>
  state.product.totalPages;

export const selectProductTotalElements = (state) =>
  state.product.totalElements;

/* ==========================================================
   DERIVED SELECTORS
========================================================== */

export const selectHasProducts = (state) =>
  state.product.products.length > 0;

export const selectHasMyProducts = (state) =>
  state.product.myProducts.length > 0;

export const selectHasSearchResults = (state) =>
  state.product.searchResults.length > 0;

export const selectHasFeaturedProducts = (state) =>
  state.product.featuredProducts.length > 0;

export const selectHasTrendingProducts = (state) =>
  state.product.trendingProducts.length > 0;

export const selectHasRecommendedProducts = (state) =>
  state.product.recommendedProducts.length > 0;

export const selectHasNewArrivals = (state) =>
  state.product.newArrivals.length > 0;

export const selectHasCategories = (state) =>
  state.product.categories.length > 0;

export const selectHasBrands = (state) =>
  state.product.brands.length > 0;

export const selectHasReviews = (state) =>
  state.product.reviews.length > 0;

export const selectHasImages = (state) =>
  state.product.images.length > 0;

export const selectIsProductSelected = (state) =>
  state.product.selectedProduct !== null;

export const selectIsProductLoading = (state) =>
  state.product.loading;

export const selectIsProductEmpty = (state) =>
  state.product.products.length === 0;

/* ==========================================================
   FILTER SELECTORS
========================================================== */

export const selectPublishedProducts = (state) =>
  state.product.products.filter(
    (product) => product.status === "PUBLISHED"
  );

export const selectArchivedProducts = (state) =>
  state.product.products.filter(
    (product) => product.status === "ARCHIVED"
  );

export const selectDraftProducts = (state) =>
  state.product.products.filter(
    (product) => product.status === "DRAFT"
  );

export const selectAvailableProducts = (state) =>
  state.product.products.filter(
    (product) => product.stockQuantity > 0
  );

export const selectOutOfStockProducts = (state) =>
  state.product.products.filter(
    (product) => product.stockQuantity <= 0
  );

export const selectLowStockProducts = (threshold = 10) => (state) =>
  state.product.products.filter(
    (product) =>
      product.stockQuantity > 0 &&
      product.stockQuantity <= threshold
  );

/* ==========================================================
   SORT SELECTORS
========================================================== */

export const selectProductsSortedByPriceAsc = (state) =>
  [...state.product.products].sort((a, b) => a.price - b.price);

export const selectProductsSortedByPriceDesc = (state) =>
  [...state.product.products].sort((a, b) => b.price - a.price);

export const selectProductsSortedByName = (state) =>
  [...state.product.products].sort((a, b) =>
    a.name.localeCompare(b.name)
  );

export const selectProductsSortedByRating = (state) =>
  [...state.product.products].sort(
    (a, b) => (b.averageRating || 0) - (a.averageRating || 0)
  );

export const selectProductsSortedByNewest = (state) =>
  [...state.product.products].sort(
    (a, b) =>
      new Date(b.createdAt).getTime() -
      new Date(a.createdAt).getTime()
  );

/* ==========================================================
   LOOKUP SELECTORS
========================================================== */

export const selectProductById = (productId) => (state) =>
  state.product.products.find((product) => product.id === productId);

export const selectProductBySku = (sku) => (state) =>
  state.product.products.find((product) => product.sku === sku);

export const selectProductByBarcode = (barcode) => (state) =>
  state.product.products.find(
    (product) => product.barcode === barcode
  );

export const selectProductsByCategoryId = (categoryId) => (state) =>
  state.product.products.filter(
    (product) => product.categoryId === categoryId
  );

export const selectProductsByBrandId = (brandId) => (state) =>
  state.product.products.filter(
    (product) => product.brandId === brandId
  );

export const selectProductsByProducer = (producerId) => (state) =>
  state.product.products.filter(
    (product) => product.producerId === producerId
  );

/* ==========================================================
   STATISTICS
========================================================== */

export const selectTotalProducts = (state) =>
  state.product.products.length;

export const selectTotalMyProducts = (state) =>
  state.product.myProducts.length;

export const selectTotalCategories = (state) =>
  state.product.categories.length;

export const selectTotalBrands = (state) =>
  state.product.brands.length;

export const selectAverageProductRating = (state) => {
  const products = state.product.products;

  if (!products.length) return 0;

  const total = products.reduce(
    (sum, product) => sum + (product.averageRating || 0),
    0
  );

  return total / products.length;
};

export const selectTotalInventoryValue = (state) =>
  state.product.products.reduce(
    (total, product) =>
      total + (product.price || 0) * (product.stockQuantity || 0),
    0
  );

export const selectTotalStockQuantity = (state) =>
  state.product.products.reduce(
    (total, product) =>
      total + (product.stockQuantity || 0),
    0
  );