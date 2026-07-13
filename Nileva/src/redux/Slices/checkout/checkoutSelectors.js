import { createSelector } from "@reduxjs/toolkit";

/*
|--------------------------------------------------------------------------
| Base Selector
|--------------------------------------------------------------------------
*/

const selectCheckoutState = (state) => state.checkout;

/*
|--------------------------------------------------------------------------
| Session
|--------------------------------------------------------------------------
*/

export const selectCheckoutSessionId = (state) =>
    selectCheckoutState(state).checkoutSessionId;

export const selectCurrentCheckoutStep = (state) =>
    selectCheckoutState(state).currentStep;

export const selectCompletedSteps = (state) =>
    selectCheckoutState(state).completedSteps;

/*
|--------------------------------------------------------------------------
| Customer
|--------------------------------------------------------------------------
*/

export const selectAddresses = (state) =>
    selectCheckoutState(state).addresses;

export const selectSelectedAddress = (state) =>
    selectCheckoutState(state).selectedAddress;

export const selectBillingInfo = (state) =>
    selectCheckoutState(state).billingInfo;

/*
|--------------------------------------------------------------------------
| Delivery
|--------------------------------------------------------------------------
*/

export const selectDeliveryOptions = (state) =>
    selectCheckoutState(state).deliveryOptions;

export const selectSelectedDelivery = (state) =>
    selectCheckoutState(state).selectedDelivery;

/*
|--------------------------------------------------------------------------
| Coupon
|--------------------------------------------------------------------------
*/

export const selectCoupon = (state) =>
    selectCheckoutState(state).coupon;

/*
|--------------------------------------------------------------------------
| Checkout Groups
|--------------------------------------------------------------------------
*/

export const selectCheckoutGroups = (state) =>
    selectCheckoutState(state).checkoutGroups;

/*
|--------------------------------------------------------------------------
| Pricing
|--------------------------------------------------------------------------
*/

export const selectPricing = (state) =>
    selectCheckoutState(state).pricing;

export const selectSubtotal = createSelector(
    [selectPricing],
    (pricing) => pricing.subtotal
);

export const selectShipping = createSelector(
    [selectPricing],
    (pricing) => pricing.shipping
);

export const selectTax = createSelector(
    [selectPricing],
    (pricing) => pricing.tax
);

export const selectDiscount = createSelector(
    [selectPricing],
    (pricing) => pricing.discount
);

export const selectGrandTotal = createSelector(
    [selectPricing],
    (pricing) => pricing.grandTotal
);

/*
|--------------------------------------------------------------------------
| Validation
|--------------------------------------------------------------------------
*/

export const selectValidation = (state) =>
    selectCheckoutState(state).validation;

export const selectStockValid = createSelector(
    [selectValidation],
    (validation) => validation.stockValid
);

export const selectAddressValid = createSelector(
    [selectValidation],
    (validation) => validation.addressValid
);

export const selectPaymentValid = createSelector(
    [selectValidation],
    (validation) => validation.paymentValid
);

/*
|--------------------------------------------------------------------------
| Inventory
|--------------------------------------------------------------------------
*/

export const selectInventoryReserved = (state) =>
    selectCheckoutState(state).inventoryReserved;

/*
|--------------------------------------------------------------------------
| Order Preview
|--------------------------------------------------------------------------
*/

export const selectOrderPreview = (state) =>
    selectCheckoutState(state).orderPreview;

/*
|--------------------------------------------------------------------------
| Loading & Errors
|--------------------------------------------------------------------------
*/

export const selectCheckoutLoading = (state) =>
    selectCheckoutState(state).loading;

export const selectCheckoutErrors = (state) =>
    selectCheckoutState(state).error;

/*
|--------------------------------------------------------------------------
| Memoized Selectors
|--------------------------------------------------------------------------
*/

/**
 * Total Number of Shops
 */
export const selectShopCount = createSelector(
    [selectCheckoutGroups],
    (groups) => groups.length
);

/**
 * Total Items Across All Shops
 */
export const selectTotalItems = createSelector(
    [selectCheckoutGroups],
    (groups) =>
        groups.reduce(
            (total, group) =>
                total + group.items.length,
            0
        )
);

/**
 * Is Checkout Ready?
 */
export const selectCheckoutReady = createSelector(
    [
        selectStockValid,
        selectAddressValid,
        selectPaymentValid,
        selectInventoryReserved
    ],
    (
        stockValid,
        addressValid,
        paymentValid,
        reserved
    ) =>
        stockValid &&
        addressValid &&
        paymentValid &&
        reserved
);

/**
 * Checkout Summary
 */
export const selectCheckoutSummary = createSelector(
    [
        selectShopCount,
        selectTotalItems,
        selectGrandTotal,
        selectCoupon
    ],
    (
        shopCount,
        totalItems,
        grandTotal,
        coupon
    ) => ({
        shopCount,
        totalItems,
        grandTotal,
        couponApplied: !!coupon
    })
);