/*
|--------------------------------------------------------------------------
| Cart Utility Functions
|--------------------------------------------------------------------------
| Pure functions only.
| No Redux.
| No API calls.
| No React.
|--------------------------------------------------------------------------
*/

/**
 * Calculate total price for one cart item.
 */
export const calculateItemTotal = (item) => {
  return item.unitPrice * item.quantity;
};

/**
 * Calculate subtotal for a single shop.
 */
export const calculateShopSubtotal = (shop) => {
  return shop.items.reduce(
    (total, item) => total + calculateItemTotal(item),
    0
  );
};

/**
 * Calculate subtotal for all shops.
 */
export const calculateCartSubtotal = (shops) => {
  return shops.reduce(
    (total, shop) => total + calculateShopSubtotal(shop),
    0
  );
};

/**
 * Calculate total quantity.
 */
export const calculateTotalItems = (shops) => {
  return shops.reduce(
    (count, shop) =>
      count +
      shop.items.reduce(
        (sum, item) => sum + item.quantity,
        0
      ),
    0
  );
};

/**
 * Calculate shipping fee.
 *
 * Current Rule:
 * KES 150 per shop.
 *
 * Can later be replaced by
 * distance-based calculation.
 */
export const calculateShipping = (shops) => {
  return shops.length * 150;
};

/**
 * VAT (16%)
 */
export const calculateTax = (subtotal) => {
  return subtotal * 0.16;
};

/**
 * Coupon discount.
 */
export const calculateDiscount = (
  subtotal,
  coupon
) => {
  if (!coupon) return 0;

  if (coupon.type === "percentage") {
    return subtotal * (coupon.value / 100);
  }

  if (coupon.type === "fixed") {
    return coupon.value;
  }

  return 0;
};

/**
 * Grand Total
 */
export const calculateGrandTotal = ({
  subtotal,
  tax,
  shipping,
  discount,
}) => {
  return subtotal + tax + shipping - discount;
};