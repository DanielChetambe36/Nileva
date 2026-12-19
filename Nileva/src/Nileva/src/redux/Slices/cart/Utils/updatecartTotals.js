export const updateCartTotals = (cart) => {
  cart.subtotal = calculateCartSubtotal(cart.shops);

  cart.totalItems = calculateTotalItems(cart.shops);

  cart.shippingFee = calculateShipping(cart.shops);

  cart.taxes = calculateTax(cart.subtotal);

  cart.discount = calculateDiscount(
    cart.subtotal,
    cart.coupon
  );

  cart.grandTotal = calculateGrandTotal({
    subtotal: cart.subtotal,
    tax: cart.taxes,
    shipping: cart.shippingFee,
    discount: cart.discount,
  });

  return cart;
};