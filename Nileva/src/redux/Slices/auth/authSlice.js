import { createSlice } from "@reduxjs/toolkit";

import { loginUser, registerUser, logoutUser, refreshAccessToken, fetchProfile, updateUserProfile, fetchPermissions,fetchManagedStores, switchRole,  forgotPasswordAction, verifyResetOtpAction, resetPasswordAction} from "./authActions";

const initialState = {
    isAuthenticated: false,
    accessToken: null,
    refreshToken: null,
    expiresAt: null,
    user: null,
    profile: null,
    activeRole: null,
    roles: [],
    permissions: [],
    managedStores: [],
    preferences: {},
    loginHistory: [],
    loading: {
        login: false,
        register: false,
        logout: false,
        profile: false,
        updateProfile: false,
        refresh: false,
        forgotPassword: false,
        verifyResetOtp: false,
        resetPassword: false
    },
    error: {
        login: null,
        register: null,
        logout: null,
        profile: null,
        updateProfile: null,
        forgotPassword: null,
        verifyResetOtp: null,
        resetPassword: null
    },
    passwordRecovery: {
        resetToken: null,
        resetRequested: false,
        otpVerified: false,
        resetSuccessful: false
    }
};

const extractRoleFromToken = (token) => {
    try {
        if (!token) return null;

        const payload = JSON.parse(atob(token.split(".")[1]));

        return payload.role?.toUpperCase() || null;
    } catch (error) {
        console.error("Failed to extract role from JWT:", error);
        return null;
    }
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        logout: () => {
        clearStoredTokens();
        return initialState;
    },
        clearAuthErrors(state) {
            Object.keys(state.error).forEach(key => {
                state.error[key] = null;
            });
        },

         clearSession: () => {
        clearStoredTokens();
        return initialState;
    },

        updatePreferences(state, action) {
            state.preferences = {
                ...state.preferences,
                ...action.payload
            };
        },

        resetPasswordRecovery(state) {
            state.passwordRecovery = {
                resetToken: null,
                resetRequested: false,
                otpVerified: false,
                resetSuccessful: false
            };

            state.loading.forgotPassword = false;
            state.loading.verifyResetOtp = false;
            state.loading.resetPassword = false;

            state.error.forgotPassword = null;
            state.error.verifyResetOtp = null;
            state.error.resetPassword = null;
        }
    },

    extraReducers: (builder) => {
        builder

            /*
            ======================================
            LOGIN
            ======================================
            */
            .addCase(loginUser.pending, (state) => {
                state.loading.login = true;
                state.error.login = null;
            })

           .addCase(loginUser.fulfilled, (state, action) => {
                const response = action.payload;

                state.loading.login = false;
                state.isAuthenticated = true;
                state.error.login = null;

                state.accessToken = response.accessToken;
                state.refreshToken = response.refreshToken;
                state.expiresAt = response.expiresAt ?? null;

                state.user = response.user ?? null;
                state.profile = response.profile ?? null;

                const tokenRole = extractRoleFromToken(response.accessToken);

               const activeRole = (
                response.activeRole ||
                response.role ||
                response.user?.role ||
                response.profile?.role ||
                tokenRole
                )?.toUpperCase() || null;

                state.activeRole = activeRole;

               state.roles = activeRole ? [activeRole] : [];

                state.permissions = response.permissions || [];
            })

            .addCase(loginUser.rejected, (state, action) => {
                    state.loading.login = false;
                    state.error.login =
                        action.payload ||
                        action.error.message ||
                        "Login failed. Please try again.";

                    state.isAuthenticated = false;
                })

            /*
            ======================================
            REGISTER
            ======================================
            */
            .addCase(registerUser.pending, (state) => {
                state.loading.register = true;
                state.error.register = null;
            })

            .addCase(registerUser.fulfilled, (state) => {
                state.loading.register = false;
            })

            .addCase(registerUser.rejected, (state, action) => {
                state.loading.register = false;
                state.error.register = action.payload;
            })

             /* =========================
           FORGOT PASSWORD
        ========================= */

        .addCase(forgotPasswordAction.pending, (state) => {
            state.loading.forgotPassword = true;
            state.error.forgotPassword = null;
            state.passwordRecovery.resetRequested = false;
        })

        .addCase(forgotPasswordAction.fulfilled, (state) => {
            state.loading.forgotPassword = false;
            state.passwordRecovery.resetRequested = true;
        })

        .addCase(forgotPasswordAction.rejected, (state, action) => {
            state.loading.forgotPassword = false;
            state.error.forgotPassword =
                action.payload || action.error.message;
        })

             /* =========================
           RESET PASSWORD
        ========================= */

        .addCase(resetPasswordAction.pending, (state) => {
            state.loading.resetPassword = true;
            state.error.resetPassword = null;
        })

        .addCase(resetPasswordAction.fulfilled, (state) => {
            state.loading.resetPassword = false;
            state.passwordRecovery.resetSuccessful = true;
        })

        .addCase(resetPasswordAction.rejected, (state, action) => {
            state.loading.resetPassword = false;
            state.error.resetPassword =
                action.payload || action.error.message;
        })
            
            // VERIFY RESET OTP
.addCase(verifyResetOtpAction.pending, (state) => {
    state.loading.verifyResetOtp = true;
    state.error.verifyResetOtp = null;
})
.addCase(verifyResetOtpAction.fulfilled, (state, action) => {
    state.loading.verifyResetOtp = false;
    state.passwordRecovery.otpVerified = true;

    const response = action.payload?.data ?? action.payload;

    state.passwordRecovery.resetToken = response?.resetToken ?? null;
})
.addCase(verifyResetOtpAction.rejected, (state, action) => {
    state.loading.verifyResetOtp = false;
    state.error.verifyResetOtp = action.payload;
})


            /*
======================================
PROFILE
======================================
*/

// FETCH PROFILE

.addCase(fetchProfile.pending, (state) => {
    state.loading.profile = true;
    state.error.profile = null;
})

.addCase(fetchProfile.fulfilled, (state, action) => {
    state.loading.profile = false;
    state.profile =  action.payload;
})

.addCase(fetchProfile.rejected, (state, action) => {
    state.loading.profile = false;
    state.profile = null;

    state.error.profile =
        action.payload?.message ||
        action.error?.message ||
        "Unable to load profile.";
})

// UPDATE PROFILE

.addCase(updateUserProfile.pending, (state) => {
    state.loading.updateProfile = true;
    state.error.updateProfile = null;
})

.addCase(updateUserProfile.fulfilled, (state, action) => {
    state.loading.updateProfile = false;
    state.profile =  action.payload;
})

.addCase(updateUserProfile.rejected, (state, action) => {
    state.loading.updateProfile = false;
    state.error.updateProfile =
        action.payload || action.error.message;
})
            /*
            ======================================
            REFRESH TOKEN
            ======================================
            */
           .addCase(refreshAccessToken.fulfilled, (state, action) => {
                const response = action.payload;

                state.accessToken = response.accessToken;
                state.refreshToken = response.refreshToken;
               state.expiresAt = response.expiresAt ?? null;
               state.isAuthenticated = Boolean(response.accessToken);
            })

            /*
            ======================================
            PERMISSIONS
            ======================================
            */
            .addCase(fetchPermissions.fulfilled, (state, action) => {
                state.permissions = action.payload;
            })

            /*
            ======================================
            STORES
            ======================================
            */
            .addCase(fetchManagedStores.fulfilled, (state, action) => {
                state.managedStores = action.payload;
            })

            /*
            ======================================
            SWITCH ROLE
            ======================================
            */
            .addCase(switchRole.fulfilled, (state, action) => {
                state.activeRole = action.payload.role;
                state.permissions = action.payload.permissions;
            })

            /*
            ======================================
            LOGOUT
            ======================================
            */
            .addCase(logoutUser.pending, (state) => {
                state.loading.logout = true;
                state.error.logout = null;
            })

            .addCase(logoutUser.fulfilled, () => {
                clearStoredTokens();
                return initialState;
            })

            .addCase(logoutUser.rejected, (state, action) => {
                const logoutError =
                    action.payload || action.error.message || "Logout failed";

                return {
                    ...initialState,
                    error: {
                        ...initialState.error,
                        logout: logoutError
                    }
                };
            });
          }
});

        export const { logout, clearAuthErrors, clearSession, updatePreferences, resetPasswordRecovery } = authSlice.actions;
        export default authSlice.reducer;
    