export const groupItemsByShop = (items) => {
  const grouped = {};

  items.forEach((item) => {
    if (!grouped[item.shopId]) {
      grouped[item.shopId] = {
        shopId: item.shopId,
        shopName: item.shopName,
        items: [],
      };
    }

    grouped[item.shopId].items.push(item);
  });

  return Object.values(grouped);
};