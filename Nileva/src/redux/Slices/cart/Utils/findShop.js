export const findShop = (
  shops,
  shopId
) => {
  return shops.find(
    (shop) => shop.shopId === shopId
  );
};