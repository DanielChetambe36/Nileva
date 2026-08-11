import apiClient from "../../../services/apiClient";

/*
|--------------------------------------------------------------------------
| Checkout Initialization
|--------------------------------------------------------------------------
*/

/**
 * Loads everything required for checkout
 */
export const initializeCheckout = () =>
    apiClient.get("/checkout");

/*
|--------------------------------------------------------------------------
| Addresses
|--------------------------------------------------------------------------
*/

export const getAddresses = () =>
    apiClient.get("/checkout/addresses");

export const addAddress = (address) =>
    apiClient.post("/checkout/addresses", address);

export const updateAddress = (
    addressId,
    address
) =>
    apiClient.put(
        `/checkout/addresses/${addressId}`,
        address
    );

export const deleteAddress = (addressId) =>
    apiClient.delete(
        `/checkout/addresses/${addressId}`
    );

export const selectAddress = (addressId) =>
    apiClient.post(
        "/checkout/select-address",
        {
            addressId
        }
    );

/*
|--------------------------------------------------------------------------
| Delivery
|--------------------------------------------------------------------------
*/

export const getDeliveryOptions = () =>
    apiClient.get(
        "/checkout/delivery-options"
    );

export const selectDeliveryOption = (
    shopId,
    deliveryMethodId
) =>
    apiClient.post(
        "/checkout/select-delivery",
        {
            shopId,
            deliveryMethodId
        }
    );

/*
|--------------------------------------------------------------------------
| Coupon
|--------------------------------------------------------------------------
*/

export const applyCoupon = (couponCode) =>
    apiClient.post(
        "/checkout/apply-coupon",
        {
            couponCode
        }
    );

export const removeCoupon = () =>
    apiClient.delete(
        "/checkout/coupon"
    );

/*
|--------------------------------------------------------------------------
| Billing
|--------------------------------------------------------------------------
*/

export const updateBillingInfo = (
    billingInfo
) =>
    apiClient.put(
        "/checkout/billing",
        billingInfo
    );

/*
|--------------------------------------------------------------------------
| Validation
|--------------------------------------------------------------------------
*/

export const validateCheckout = () =>
    apiClient.post(
        "/checkout/validate"
    );

/*
|--------------------------------------------------------------------------
| Order Submission
|--------------------------------------------------------------------------
*/

export const submitCheckout = (
    checkoutPayload
) =>
    apiClient.post(
        "/checkout/submit",
        checkoutPayload
    );

    /**
     * checkout-service
│
├── config
│   ├── RestClientConfig.java
│   ├── SecurityConfig.java
│   └── CheckoutProperties.java
│
├── controller
│   └── CheckoutController.java
│
├── service
│   ├── CheckoutService.java
│   └── CheckutServiceImpl.java
│
├── client
│   ├── CartClient.java
│   ├── UserClient.java
│   ├── InventoryClient.java
│   ├── CourierClient.java
│   ├── PromotionClient.java
│   ├── OrderClient.java
│   └── BillingClient.java
│
├── dto
│   ├── request
│   └── response
│
├── exception
│
└── CheckoutServiceApplication.java
     */

/**
 * Checkout
    │
    ├── Cart
    ├── User
    ├── Promotion
    ├── Courier
    ├── Reservation
    ├── Payment
    └── Order
 */