import apiClient from "../apiClient";

/*
|--------------------------------------------------------------------------
| Authentication
|--------------------------------------------------------------------------
*/

export const login = (credentials) =>
  apiClient.post("/auth/login", credentials);

export const register = (userData) =>
  apiClient.post("/auth/register", userData);

export const logout = () =>
  apiClient.post("/auth/logout");

/*
|--------------------------------------------------------------------------
| Tokens
|--------------------------------------------------------------------------
*/

export const refreshToken = (refreshToken) =>
  apiClient.post("/auth/refresh", {
    refreshToken,
  });

/*
|--------------------------------------------------------------------------
| Password
|--------------------------------------------------------------------------
*/

export const forgotPassword = (email) =>
  apiClient.post("/auth/forgot-password", {
    email,
  });

export const resetPassword = (payload) =>
  apiClient.post(
    "/auth/reset-password",
    payload
  );

/*
|--------------------------------------------------------------------------
| Email Verification
|--------------------------------------------------------------------------
*/

export const verifyEmail = (token) =>
  apiClient.post("/auth/verify-email", {
    token,
  });

export const resendVerification = (email) =>
  apiClient.post(
    "/auth/resend-verification",
    {
      email,
    }
  );

/*
|--------------------------------------------------------------------------
| Profile
|--------------------------------------------------------------------------
*/

export const getProfile = () =>
  apiClient.get("/users/profile");

export const updateProfile = (profile) =>
  apiClient.put(
    "/users/profile",
    profile
  );

/*
|--------------------------------------------------------------------------
| Security
|--------------------------------------------------------------------------
*/

export const changePassword = (payload) =>
  apiClient.post(
    "/users/change-password",
    payload
  );

export const enableTwoFactor = () =>
  apiClient.post("/users/2fa/enable");

export const disableTwoFactor = () =>
  apiClient.post("/users/2fa/disable");