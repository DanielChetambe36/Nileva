export const selectInventoryState = (state) => state.inventory;

export const selectInventories = (state) =>
  state.inventory.inventories;

export const selectCurrentInventory = (state) =>
  state.inventory.currentInventory;

export const selectInventoryLoading = (state) =>
  state.inventory.loading;

export const selectInventoryError = (state) =>
  state.inventory.error;

export const selectLowStockItems = (state) =>
  state.inventory.lowStockItems;

export const selectInventoryCount = (state) =>
  state.inventory.inventories.length;

export const selectInventoryById = (inventoryId) => (state) =>
  state.inventory.inventories.find(
    (item) => item.id === inventoryId
  );

export const selectInventoryByProduct = (productId) => (state) =>
  state.inventory.inventories.filter(
    (item) => item.productId === productId
  );

export const selectInventoryByShop = (shopId) => (state) =>
  state.inventory.inventories.filter(
    (item) => item.shopId === shopId
  );

export const selectAvailableInventory = (state) =>
  state.inventory.inventories.filter(
    (item) => item.quantity > 0
  );

export const selectOutOfStockInventory = (state) =>
  state.inventory.inventories.filter(
    (item) => item.quantity === 0
  );

export const selectReservedInventory = (state) =>
  state.inventory.inventories.filter(
    (item) => item.reservedQuantity > 0
  );