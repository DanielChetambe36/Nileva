import { createSlice } from "@reduxjs/toolkit";

import {
  fetchCouriers,
  fetchCourierById,
  calculateShipping,
  trackShipment,
  assignCourier,
} from "./courierActions";

const initialState = {
  couriers: [],
  selectedCourier: null,

  shippingRates: [],
  deliveryEstimate: null,

  tracking: null,
  trackingHistory: [],

  loading: false,
  success: false,
  error: null,
};

const courierSlice = createSlice({
  name: "courier",
  initialState,

  reducers: {
    setSelectedCourier(state, action) {
      state.selectedCourier = action.payload;
    },

    clearTracking(state) {
      state.tracking = null;
      state.trackingHistory = [];
    },

    clearCourierError(state) {
      state.error = null;
    },

    resetCourierState() {
      return initialState;
    },
  },

  extraReducers: (builder) => {
    builder

      // ===============================
      // Fetch Couriers
      // ===============================
      .addCase(fetchCouriers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCouriers.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.couriers = action.payload;
      })
      .addCase(fetchCouriers.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.error = action.payload;
      })

      // ===============================
      // Fetch Courier By Id
      // ===============================
      .addCase(fetchCourierById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCourierById.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.selectedCourier = action.payload;
      })
      .addCase(fetchCourierById.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.error = action.payload;
      })

      // ===============================
      // Calculate Shipping
      // ===============================
      .addCase(calculateShipping.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(calculateShipping.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        state.shippingRates =
          action.payload.shippingRates ||
          action.payload.rates ||
          [];

        state.deliveryEstimate =
          action.payload.deliveryEstimate ||
          action.payload.estimatedDelivery ||
          null;
      })
      .addCase(calculateShipping.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.error = action.payload;
      })

      // ===============================
      // Track Shipment
      // ===============================
      .addCase(trackShipment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(trackShipment.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        state.tracking = action.payload;

        state.trackingHistory =
          action.payload.history ||
          action.payload.events ||
          [];
      })
      .addCase(trackShipment.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.error = action.payload;
      })

      // ===============================
      // Assign Courier
      // ===============================
      .addCase(assignCourier.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(assignCourier.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        if (action.payload.courier) {
          state.selectedCourier = action.payload.courier;
        }
      })
      .addCase(assignCourier.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.error = action.payload;
      });
  },
});

export const {
  setSelectedCourier,
  clearTracking,
  clearCourierError,
  resetCourierState,
} = courierSlice.actions;

export default courierSlice.reducer;