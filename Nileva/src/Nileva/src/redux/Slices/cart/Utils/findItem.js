export const findItem = (
  shop,
  productId,
  variantId,
  sellerId
) => {
  return shop.items.find(
    (item) =>
      item.productId === productId &&
      item.variant?.id === variantId &&
      item.sellerId === sellerId
  );
};