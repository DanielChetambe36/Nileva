import apiClient from "../../../services/apiClient";

/*
|--------------------------------------------------------------------------
| Cart API Endpoints
|--------------------------------------------------------------------------
*/

const CART_ENDPOINT = "/cart";

/*
|--------------------------------------------------------------------------
| Get Cart
|--------------------------------------------------------------------------
*/

export const getCart = () => {
  return apiClient.get(CART_ENDPOINT);
};

/*
|--------------------------------------------------------------------------
| Save Entire Cart
|--------------------------------------------------------------------------
*/

export const saveCart = (cart) => {
  return apiClient.put(CART_ENDPOINT, cart);
};

/*
|--------------------------------------------------------------------------
| Add Item
|--------------------------------------------------------------------------
*/

export const addCartItem = (item) => {
  return apiClient.post(`${CART_ENDPOINT}/items`, item);
};

/*
|--------------------------------------------------------------------------
| Update Item
|--------------------------------------------------------------------------
*/

export const updateCartItem = (cartItemId, quantity) => {
  return apiClient.put(
    `${CART_ENDPOINT}/items/${cartItemId}`,
    { quantity }
  );
};

/*
|--------------------------------------------------------------------------
| Remove Item
|--------------------------------------------------------------------------
*/

export const removeCartItem = (cartItemId) => {
  return apiClient.delete(
    `${CART_ENDPOINT}/items/${cartItemId}`
  );
};

/*
|--------------------------------------------------------------------------
| Clear Cart
|--------------------------------------------------------------------------
*/

export const clearServerCart = () => {
  return apiClient.delete(CART_ENDPOINT);
};

/*
|--------------------------------------------------------------------------
| Apply Coupon
|--------------------------------------------------------------------------
*/

export const applyCoupon = (couponCode) => {
  return apiClient.post(
    `${CART_ENDPOINT}/coupon`,
    { couponCode }
  );
};

/*
|--------------------------------------------------------------------------
| Validate Inventory
|--------------------------------------------------------------------------
*/

export const validateInventory = () => {
  return apiClient.get(
    `${CART_ENDPOINT}/validate`
  );
};

/*
|--------------------------------------------------------------------------
| Estimate Shipping
|--------------------------------------------------------------------------
*/

export const estimateShipping = (addressId) => {
  return apiClient.get(
    `${CART_ENDPOINT}/shipping/${addressId}`
  );
};

/*
|--------------------------------------------------------------------------
| Merge Guest Cart
|--------------------------------------------------------------------------
*/

export const mergeGuestCart = (guestCart) => {
  return apiClient.post(
    `${CART_ENDPOINT}/merge`,
    guestCart
  );
};

/**
 * cart-service
│
├── src/main/java/org/tradepulse/cart_service
│
├── config
│   ├── SecurityConfig.java
│   ├── JwtAuthenticationFilter.java
│   ├── OpenApiConfig.java
│   └── FeignConfig.java
│
├── controller
│   └── CartController.java
│
├── service
│   ├── CartService.java
│   ├── CartServiceImpl.java
│   ├── InventoryIntegrationService.java
│   ├── InventoryIntegrationServiceImpl.java
│   ├── ShippingIntegrationService.java
│   ├── PromotionIntegrationService.java
│   └── ProductIntegrationService.java
│
├── repository
│   ├── CartRepository.java
│   └── CartItemRepository.java
│
├── entity
│   ├── Cart.java
│   ├── CartItem.java
│   ├── Coupon.java
│   └── GuestCart.java
│
├── dto
│   ├── CartDTO.java
│   ├── CartItemDTO.java
│   ├── AddCartItemRequest.java
│   ├── UpdateCartItemRequest.java
│   ├── ApplyCouponRequest.java
│   ├── MergeGuestCartRequest.java
│   ├── ShippingEstimateDTO.java
│   └── CartValidationDTO.java
│
├── mapper
│   └── CartMapper.java
│
├── exception
│   ├── CartNotFoundException.java
│   ├── CartItemNotFoundException.java
│   ├── CouponException.java
│   └── GlobalExceptionHandler.java
│
└── client
    ├── InventoryClient.java
    ├── ProductClient.java
    ├── ShippingClient.java
    └── PromotionClient.java
 */


  /**
   * tradepulse-security-starter
│
├── config
│     SecurityConfig
│
├── jwt
│     JwtService
│     JwtAuthenticationFilter
│     JwtAuthenticationEntryPoint
│     JwtAccessDeniedHandler
│
├── currentuser
│     CurrentUserService
│     CurrentUserServiceImpl
│
├── annotation
│     CurrentUser
│
├── model
│     AuthenticatedUser
│
└── autoconfigure
      SecurityAutoConfiguration
   */