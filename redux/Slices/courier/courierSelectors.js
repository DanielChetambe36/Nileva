export const selectCourierState = (state) => state.courier;

export const selectCouriers = (state) =>
  state.courier.couriers;

export const selectSelectedCourier = (state) =>
  state.courier.selectedCourier;

export const selectShippingRates = (state) =>
  state.courier.shippingRates;

export const selectDeliveryEstimate = (state) =>
  state.courier.deliveryEstimate;

export const selectTracking = (state) =>
  state.courier.tracking;

export const selectTrackingHistory = (state) =>
  state.courier.trackingHistory;

export const selectCourierLoading = (state) =>
  state.courier.loading;

export const selectCourierSuccess = (state) =>
  state.courier.success;

export const selectCourierError = (state) =>
  state.courier.error;