export const updateShopTotals = (shop) => {
  shop.subtotal = calculateShopSubtotal(shop);

  shop.totalItems = shop.items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return shop;
};