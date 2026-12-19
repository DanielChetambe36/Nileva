const BASE_URL = "http://localhost:8080/api/wishlist";

/*
|--------------------------------------------------------------------------
| API Request Helper
|--------------------------------------------------------------------------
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
    const error = await response.json().catch(() => ({}));

    throw new Error(
      error.message || "Wishlist request failed."
    );
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
};

/*
|--------------------------------------------------------------------------
| Wishlist
|--------------------------------------------------------------------------
*/

export const getWishlist = async () => {
  return request(BASE_URL);
};

export const addWishlistItem = async (item) => {
  return request(`${BASE_URL}/items`, {
    method: "POST",
    body: JSON.stringify(item),
  });
};

export const removeWishlistItem = async (wishlistItemId) => {
  return request(`${BASE_URL}/items/${wishlistItemId}`, {
    method: "DELETE",
  });
};

export const clearWishlist = async () => {
  return request(BASE_URL, {
    method: "DELETE",
  });
};

/*
|--------------------------------------------------------------------------
| Save For Later
|--------------------------------------------------------------------------
*/

export const saveForLater = async (item) => {
  return request(`${BASE_URL}/saved`, {
    method: "POST",
    body: JSON.stringify(item),
  });
};

export const removeSavedItem = async (savedItemId) => {
  return request(`${BASE_URL}/saved/${savedItemId}`, {
    method: "DELETE",
  });
};

/*
|--------------------------------------------------------------------------
| Shop Following
|--------------------------------------------------------------------------
*/

export const followShop = async (shopId) => {
  return request(`${BASE_URL}/shops/${shopId}/follow`, {
    method: "POST",
  });
};

export const unfollowShop = async (shopId) => {
  return request(`${BASE_URL}/shops/${shopId}/follow`, {
    method: "DELETE",
  });
};

/*
|--------------------------------------------------------------------------
| Brand Following
|--------------------------------------------------------------------------
*/

export const followBrand = async (brandId) => {
  return request(`${BASE_URL}/brands/${brandId}/follow`, {
    method: "POST",
  });
};

export const unfollowBrand = async (brandId) => {
  return request(`${BASE_URL}/brands/${brandId}/follow`, {
    method: "DELETE",
  });
};

/*
|--------------------------------------------------------------------------
| Alerts
|--------------------------------------------------------------------------
*/

export const updatePriceAlert = async (
  wishlistItemId,
  enabled
) => {
  return request(
    `${BASE_URL}/items/${wishlistItemId}/price-alert`,
    {
      method: "PATCH",
      body: JSON.stringify({ enabled }),
    }
  );
};

export const updateStockAlert = async (
  wishlistItemId,
  enabled
) => {
  return request(
    `${BASE_URL}/items/${wishlistItemId}/stock-alert`,
    {
      method: "PATCH",
      body: JSON.stringify({ enabled }),
    }
  );
};

/*
|--------------------------------------------------------------------------
| Recently Viewed
|--------------------------------------------------------------------------
*/

export const addRecentlyViewed = async (productId) => {
  return request(`${BASE_URL}/recently-viewed`, {
    method: "POST",
    body: JSON.stringify({ productId }),
  });
};

export const getRecentlyViewed = async () => {
  return request(`${BASE_URL}/recently-viewed`);
};

/**
 * wishlist-service
│
├── config
│   ├── RestClientConfig.java
│   ├── SecurityConfig.java
│   └── WishlistProperties.java
│
├── controller
│   └── WishlistController.java
│
├── service
│   ├── WishlistService.java
│   └── WishlistServiceImpl.java
│
├── client
│   └── ProductClient.java
│
├── dto
│   ├── request
│   │   ├── AddWishlistItemRequest.java
│   │   ├── SaveForLaterRequest.java
│   │   ├── AlertUpdateRequest.java
│   │   └── RecentlyViewedRequest.java
│   │
│   └── response
│       ├── WishlistResponse.java
│       ├── WishlistItemResponse.java
│       ├── SavedItemResponse.java
│       ├── RecentlyViewedResponse.java
│       ├── ShopFollowResponse.java
│       ├── BrandFollowResponse.java
│       └── ProductResponse.java
│
├── entity
│   ├── Wishlist.java
│   ├── WishlistItem.java
│   ├── SavedItem.java
│   ├── FollowedShop.java
│   ├── FollowedBrand.java
│   └── RecentlyViewed.java
│
├── repository
│   ├── WishlistRepository.java
│   ├── WishlistItemRepository.java
│   ├── SavedItemRepository.java
│   ├── FollowedShopRepository.java
│   ├── FollowedBrandRepository.java
│   └── RecentlyViewedRepository.java
│
├── mapper
│   └── WishlistMapper.java
│
├── exception
│   ├── ResourceNotFoundException.java
│   ├── DuplicateResourceException.java
│   └── GlobalExceptionHandler.java
│
└── WishlistServiceApplication.java
 */

/**
 * <dependency>
    <groupId>org.tradepulse</groupId>
    <artifactId>tradepulse-security-starter</artifactId>
    <version>${tradepulse.version}</version>
</dependency>

<dependency>
    <groupId>org.tradepulse</groupId>
    <artifactId>tradepulse-common</artifactId>
    <version>${tradepulse.version}</version>
</dependency>
 */