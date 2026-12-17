
import { createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "../../../services/apiClient";

import {
    login,
    register,
    logout,
    refreshToken as requestRefreshToken,
    forgotPassword,
    verifyResetOtp,
    resetPassword,
    verifyEmail,
    resendVerification,
    getProfile,
    updateProfile,
    changePassword,
    enableTwoFactor,
    disableTwoFactor
} from "../auth/authAPI";

/* Authentication */

export const loginUser = createAsyncThunk(
    "auth/login",
    async (credentials, { rejectWithValue }) => {
        try {
            const response = await login(credentials);

            return response?.data ?? response;
        } catch (error) {
            return rejectWithValue(
                error.data?.message ||
                error.data?.error ||
                error.message ||
                "Login failed. Please check your credentials."
            );
        }
    }
);

export const registerUser = createAsyncThunk(
    "auth/register",
    async (userData, { rejectWithValue }) => {
        try {
            const response = await register(userData);
            return response?.data ?? response;
        } catch (error) {
            return rejectWithValue(
                error.data?.message ||
                error.message ||
                "Registration failed."
            );
        }
    }
);

/* Logout */

export const logoutUser = createAsyncThunk(
    "auth/logout",
    async (_, { getState, rejectWithValue }) => {
        try {
            const { accessToken, refreshToken } = getState().auth;

            if (refreshToken) {
                await logout(accessToken, refreshToken);
            }

            return true;
        } catch (error) {
            return rejectWithValue(
                error.data?.message ||
                error.message ||
                "Logout failed."
            );
        }
    }
);

/* Token Management */

export const refreshAccessToken = createAsyncThunk(
    "auth/refreshToken",
    async (_, { getState, rejectWithValue }) => {
        try {
            const currentRefreshToken = getState().auth.refreshToken;

            if (!currentRefreshToken) {
                return rejectWithValue(
                    "No refresh token available. Please log in again."
                );
            }

            const response = await requestRefreshToken(currentRefreshToken);

            return response?.data ?? response;
        } catch (error) {
            return rejectWithValue(
                error.data?.message ||
                error.message ||
                "Token refresh failed."
            );
        }
    }
);

/* OTP Verification */

export const verifyResetOtpAction = createAsyncThunk(
    "auth/verifyResetOtp",
    async (payload, { rejectWithValue }) => {
        try {
            const response = await verifyResetOtp(payload);
            return response?.data ?? response;
        } catch (error) {
            return rejectWithValue(
                error.data?.message ||
                error.message ||
                "OTP verification failed."
            );
        }
    }
);

/* Profile */

export const fetchProfile = createAsyncThunk(
    "auth/profile",
    async (_, { rejectWithValue }) => {
        try {
            const response = await getProfile();

            return response?.data ?? response;

        } catch (error) {

            return rejectWithValue({
                status: error.status || error.statusCode || 0,
                message: error.message || "Unable to retrieve your profile."
            });
        }
    }
);

export const updateUserProfile = createAsyncThunk(
    "auth/updateProfile",
    async (profile, { rejectWithValue }) => {
        try {
            const response = await updateProfile(profile);
            return response?.data ?? response;
        } catch (error) {
            return rejectWithValue(
                error.data?.message ||
                error.message ||
                "Failed to update profile. Please try again."
            );
        }
    }
);

/* Password */

export const forgotPasswordAction = createAsyncThunk(
    "auth/forgotPassword",
    async (email, { rejectWithValue }) => {
        try {
            return await forgotPassword(email);
        } catch (error) {
            return rejectWithValue(
                error.data?.message || error.message
            );
        }
    }
);

export const resetPasswordAction = createAsyncThunk(
    "auth/resetPassword",
    async (payload, { rejectWithValue }) => {
        try {
            return await resetPassword(payload);
        } catch (error) {
            return rejectWithValue(
                error.data?.message || error.message
            );
        }
    }
);

export const changePasswordAction = createAsyncThunk(
    "auth/changePassword",
    async (payload, { rejectWithValue }) => {
        try {
            return await changePassword(payload);
        } catch (error) {
            return rejectWithValue(
                error.data?.message || error.message
            );
        }
    }
);

/* Email Verification */

export const verifyEmailAction = createAsyncThunk(
    "auth/verifyEmail",
    async (token, { rejectWithValue }) => {
        try {
            return await verifyEmail(token);
        } catch (error) {
            return rejectWithValue(
                error.data?.message || error.message
            );
        }
    }
);

export const resendVerificationAction = createAsyncThunk(
    "auth/resendVerification",
    async (email, { rejectWithValue }) => {
        try {
            return await resendVerification(email);
        } catch (error) {
            return rejectWithValue(
                error.data?.message || error.message
            );
        }
    }
);

/* Two-Factor Authentication */

export const enableTwoFactorAction = createAsyncThunk(
    "auth/enable2FA",
    async (_, { rejectWithValue }) => {
        try {
            return await enableTwoFactor();
        } catch (error) {
            return rejectWithValue(
                error.data?.message || error.message
            );
        }
    }
);

export const disableTwoFactorAction = createAsyncThunk(
    "auth/disable2FA",
    async (_, { rejectWithValue }) => {
        try {
            return await disableTwoFactor();
        } catch (error) {
            return rejectWithValue(
                error.data?.message || error.message
            );
        }
    }
);

/* Role Management */

export const switchRole = createAsyncThunk(
    "auth/switchRole",
    async (role, { rejectWithValue }) => {
        try {
            return await apiClient.post("/auth/switch-role", { role });
        } catch (error) {
            return rejectWithValue(
                error.data?.message || error.message
            );
        }
    }
);

/* Permissions */

export const fetchPermissions = createAsyncThunk(
    "auth/permissions",
    async (_, { rejectWithValue }) => {
        try {
            return await apiClient.get("/users/permissions");
        } catch (error) {
            return rejectWithValue(
                error.data?.message || error.message
            );
        }
    }
);

/* Managed Stores */

export const fetchManagedStores = createAsyncThunk(
    "auth/stores",
    async (_, { rejectWithValue }) => {
        try {
            return await apiClient.get("/users/stores");
        } catch (error) {
            return rejectWithValue(
                error.data?.message || error.message
            );
        }
    }
);
