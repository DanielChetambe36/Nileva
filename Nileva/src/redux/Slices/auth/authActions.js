import { createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "../../../services/apiClient";

import {
    login,
    register,
    logout,
    refreshToken,
    forgotPassword,
    resetPassword,
    verifyEmail,
    resendVerification,
    getProfile,
    updateProfile,
    changePassword,
    enableTwoFactor,
    disableTwoFactor,
} from "../../../services/auth/authAPI";

/*
|--------------------------------------------------------------------------
| Authentication
|--------------------------------------------------------------------------
*/

export const loginUser = createAsyncThunk(
    "auth/login",

    async (credentials, { rejectWithValue }) => {

        try {

            return await login(credentials);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }
);

export const registerUser = createAsyncThunk(
    "auth/register",

    async (userData, { rejectWithValue }) => {

        try {

            return await register(userData);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }
);

export const logoutUser = createAsyncThunk(
    "auth/logout",

    async (_, { rejectWithValue }) => {

        try {

            await logout();

            return true;

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }
);

/*
|--------------------------------------------------------------------------
| Token Management
|--------------------------------------------------------------------------
*/

export const refreshAccessToken = createAsyncThunk(
    "auth/refreshToken",

    async (refresh, { rejectWithValue }) => {

        try {

            return await refreshToken(refresh);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }
);

/*
|--------------------------------------------------------------------------
| Profile
|--------------------------------------------------------------------------
*/

export const fetchProfile = createAsyncThunk(
    "auth/profile",

    async (_, { rejectWithValue }) => {

        try {

            return await getProfile();

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }
);

export const updateUserProfile = createAsyncThunk(
    "auth/updateProfile",

    async (profile, { rejectWithValue }) => {

        try {

            return await updateProfile(profile);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }
);

/*
|--------------------------------------------------------------------------
| Password
|--------------------------------------------------------------------------
*/

export const forgotPasswordAction = createAsyncThunk(
    "auth/forgotPassword",

    async (email, { rejectWithValue }) => {

        try {

            return await forgotPassword(email);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }
);

export const resetPasswordAction = createAsyncThunk(
    "auth/resetPassword",

    async (payload, { rejectWithValue }) => {

        try {

            return await resetPassword(payload);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }
);

export const changePasswordAction = createAsyncThunk(
    "auth/changePassword",

    async (payload, { rejectWithValue }) => {

        try {

            return await changePassword(payload);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }
);

/*
|--------------------------------------------------------------------------
| Email Verification
|--------------------------------------------------------------------------
*/

export const verifyEmailAction = createAsyncThunk(
    "auth/verifyEmail",

    async (token, { rejectWithValue }) => {

        try {

            return await verifyEmail(token);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }
);

export const resendVerificationAction = createAsyncThunk(
    "auth/resendVerification",

    async (email, { rejectWithValue }) => {

        try {

            return await resendVerification(email);

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }
);

/*
|--------------------------------------------------------------------------
| Two Factor Authentication
|--------------------------------------------------------------------------
*/

export const enableTwoFactorAction = createAsyncThunk(
    "auth/enable2FA",

    async (_, { rejectWithValue }) => {

        try {

            return await enableTwoFactor();

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }
);

export const disableTwoFactorAction = createAsyncThunk(
    "auth/disable2FA",

    async (_, { rejectWithValue }) => {

        try {

            return await disableTwoFactor();

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }
);

export const switchRole = createAsyncThunk(
    "auth/switchRole",

    async (role, { rejectWithValue }) => {

        try {

            return await apiClient.post(
                "/auth/switch-role",
                { role }
            );

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }
);

export const fetchPermissions =
createAsyncThunk(

    "auth/permissions",

    async (_, { rejectWithValue }) => {

        try {

            return await apiClient.get(
                "/users/permissions"
            );

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }
);

export const fetchManagedStores =
createAsyncThunk(

    "auth/stores",

    async (_, { rejectWithValue }) => {

        try {

            return await apiClient.get(
                "/users/stores"
            );

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }
);