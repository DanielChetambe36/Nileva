import { createAsyncThunk } from "@reduxjs/toolkit";
import courierAPI from "./courierAPI";

export const fetchCouriers = createAsyncThunk(
  "courier/fetchCouriers",
  async (_, thunkAPI) => {
    try {
      const response = await courierAPI.getCouriers();
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to fetch couriers."
      );
    }
  }
);

export const fetchCourierById = createAsyncThunk(
  "courier/fetchCourierById",
  async (courierId, thunkAPI) => {
    try {
      const response = await courierAPI.getCourierById(courierId);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to fetch courier."
      );
    }
  }
);

export const calculateShipping = createAsyncThunk(
  "courier/calculateShipping",
  async (payload, thunkAPI) => {
    try {
      const response = await courierAPI.calculateShipping(payload);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message ||
          "Failed to calculate shipping."
      );
    }
  }
);

export const trackShipment = createAsyncThunk(
  "courier/trackShipment",
  async (trackingNumber, thunkAPI) => {
    try {
      const response = await courierAPI.trackShipment(
        trackingNumber
      );
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message ||
          "Unable to track shipment."
      );
    }
  }
);

export const assignCourier = createAsyncThunk(
  "courier/assignCourier",
  async ({ orderId, courierId }, thunkAPI) => {
    try {
      const response = await courierAPI.assignCourier(
        orderId,
        courierId
      );
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message ||
          "Courier assignment failed."
      );
    }
  }
);