import apiClient from "../../../services/apiClient";

const BASE_URL = "/couriers";

const courierAPI = {
  getCouriers: () =>
    apiClient.get(BASE_URL),

  getCourierById: (courierId) =>
    apiClient.get(`${BASE_URL}/${courierId}`),

  calculateShipping: (payload) =>
    apiClient.post(`${BASE_URL}/shipping/calculate`, payload),

  trackShipment: (trackingNumber) =>
    apiClient.get(`${BASE_URL}/track/${trackingNumber}`),

  assignCourier: (orderId, courierId) =>
    apiClient.put(`/orders/${orderId}/courier`, {
      courierId,
    }),
};

export default courierAPI;