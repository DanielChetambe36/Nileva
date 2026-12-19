
import apiClient from "../../../services/apiClient";

/**
 * Native fetch API client returns parsed JSON directly.
 * This helper also supports a backend response wrapped in { data: ... }.
 */
const unwrapResponse = (response) => response?.data ?? response;

/* Authentication */
export const login = async (credentials) => {
    const response = await apiClient.post(
        "/auth/login",
        credentials
    );

    return unwrapResponse(response);
};

export const register = async (userData) => {
    const response = await apiClient.post(
        "/auth/register",
        userData
    );

    return unwrapResponse(response);
};

export const logout = async (accessToken, refreshToken) => {
    const response = await apiClient.post(
        "/auth/logout",
        {
            accessToken,
            refreshToken,
        }
    );

    return unwrapResponse(response);
};

/* Tokens */
export const refreshToken = async (refreshToken) => {
    const response = await apiClient.post(
        "/auth/refresh",
        { refreshToken }
    );

    return unwrapResponse(response);
};

/* Password */
export const forgotPassword = (email) =>
    apiClient.post("/auth/forgot-password", { email });

export const resetPassword = (payload) =>
    apiClient.post("/auth/reset-password", payload);

export const verifyResetOtp = (payload) =>
    apiClient.post("/auth/verify-reset-otp", payload);

/* Email Verification */
export const verifyEmail = (token) =>
    apiClient.post("/auth/verify-email", { token });

export const resendVerification = (email) =>
    apiClient.post("/auth/resend-verification", { email });

/* Profile */
export const getProfile = async () => {
    const response = await apiClient.get("/users/profile");
    return unwrapResponse(response);
};

export const updateProfile = async (profile) => {
    const response = await apiClient.put(
        "/users/profile",
        profile
    );

    return unwrapResponse(response);
};

/* Security */
export const changePassword = (payload) =>
    apiClient.post("/users/change-password", payload);

export const enableTwoFactor = () =>
    apiClient.post("/users/2fa/enable");

export const disableTwoFactor = () =>
    apiClient.post("/users/2fa/disable");
