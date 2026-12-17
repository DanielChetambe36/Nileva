import { createSlice } from "@reduxjs/toolkit";
import * as actions from "./inventoryActions";

const initialState = {
  inventories: [],
  currentInventory: null,
  lowStockItems: [],
  loading: false,
  error: null,
};

const updateInventory = (state, inventory) => {
  const index = state.inventories.findIndex(
    (i) => i.id === inventory.id
  );

  if (index >= 0) {
    state.inventories[index] = inventory;
  } else {
    state.inventories.unshift(inventory);
  }

  state.currentInventory = inventory;
};

const inventorySlice = createSlice({
  name: "inventory",
  initialState,
  reducers: {
    clearInventoryError(state) {
      state.error = null;
    },

    clearCurrentInventory(state) {
      state.currentInventory = null;
    },
  },

  extraReducers: (builder) => {
    builder

      .addMatcher(
        (action) =>
          action.type.startsWith("inventory/") &&
          action.type.endsWith("/pending"),
        (state) => {
          state.loading = true;
          state.error = null;
        }
      )

      .addMatcher(
        (action) =>
          action.type.startsWith("inventory/") &&
          action.type.endsWith("/rejected"),
        (state, action) => {
          state.loading = false;
          state.error = action.payload;
        }
      )

      .addMatcher(
        (action) =>
          action.type.startsWith("inventory/") &&
          action.type.endsWith("/fulfilled"),
        (state) => {
          state.loading = false;
        }
      )

      .addCase(actions.fetchInventories.fulfilled, (state, action) => {
        state.inventories = action.payload;
      })

      .addCase(actions.fetchInventory.fulfilled, (state, action) => {
        state.currentInventory = action.payload;
      })

      .addCase(actions.fetchInventoryByProduct.fulfilled, (state, action) => {
        state.inventories = action.payload;
      })

      .addCase(actions.fetchInventoryByShop.fulfilled, (state, action) => {
        state.inventories = action.payload;
      })

      .addCase(actions.createInventory.fulfilled, (state, action) => {
        state.inventories.unshift(action.payload);
      })

      .addCase(actions.updateInventory.fulfilled, (state, action) => {
        updateInventory(state, action.payload);
      })

      .addCase(actions.deleteInventory.fulfilled, (state, action) => {
        state.inventories = state.inventories.filter(
          (i) => i.id !== action.payload
        );
      })

      .addCase(actions.increaseStock.fulfilled, updateInventory)

      .addCase(actions.decreaseStock.fulfilled, updateInventory)

      .addCase(actions.reserveStock.fulfilled, updateInventory)

      .addCase(actions.releaseReservedStock.fulfilled, updateInventory)

      .addCase(actions.adjustStock.fulfilled, updateInventory)

      .addCase(actions.fetchLowStock.fulfilled, (state, action) => {
        state.lowStockItems = action.payload;
      });
  },
});

export const {
  clearInventoryError,
  clearCurrentInventory,
} = inventorySlice.actions;

export default inventorySlice.reducer;