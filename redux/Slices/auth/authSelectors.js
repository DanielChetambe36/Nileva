import { createSelector } from "@reduxjs/toolkit";

/*
|--------------------------------------------------------------------------
| Base Selector
|--------------------------------------------------------------------------
*/

const selectAuthState = (state) => state.auth;

export const selectLoginLoading = (state) => state.auth.loading.login;
export const selectRegisterLoading = (state) => state.auth.loading.register;

export const selectLoginError = (state) => state.auth.error.login;
export const selectRegisterError = (state) => state.auth.error.register;

export const selectLogoutLoading = (state) =>
    state.auth.loading.logout;
/*
|--------------------------------------------------------------------------
| Authentication
|--------------------------------------------------------------------------
*/
export const selectIsAuthenticated = (state) =>
    selectAuthState(state).isAuthenticated;

export const selectAccessToken = (state) =>
    selectAuthState(state).accessToken;

export const selectRefreshToken = (state) =>
    selectAuthState(state).refreshToken;

export const selectTokenExpiry = (state) =>
    selectAuthState(state).expiresAt;

/*
|--------------------------------------------------------------------------
| User
|--------------------------------------------------------------------------
*/
export const selectCurrentUser = (state) =>
    selectAuthState(state).user;

export const selectUserProfile = (state) =>
    selectAuthState(state).profile;

export const selectPreferences = (state) =>
    selectAuthState(state).preferences;

/*
|--------------------------------------------------------------------------
| Roles & Permissions
|--------------------------------------------------------------------------
*/

export const selectRoles = (state) =>
    selectAuthState(state).roles;

export const selectActiveRole = (state) =>
    selectAuthState(state).activeRole;

export const selectPermissions = (state) =>
    selectAuthState(state).permissions;

/*
|--------------------------------------------------------------------------
| Businesses
|--------------------------------------------------------------------------
*/

export const selectManagedStores = (state) =>
    selectAuthState(state).managedStores;

export const selectActiveStore = (state) =>
    selectAuthState(state).activeStore;

/*
|--------------------------------------------------------------------------
| Loading & Errors
|--------------------------------------------------------------------------
*/

export const selectAuthLoading = (state) =>
    selectAuthState(state).loading;

export const selectAuthErrors = (state) =>
    selectAuthState(state).error;


/*Profile Loading & Errors*/

export const selectProfileLoading = (state) =>
    selectAuthState(state).loading.profile;

export const selectProfileError = (state) =>
    selectAuthState(state).error.profile;

export const selectProfileUpdateLoading = (state) =>
    selectAuthState(state).loading.updateProfile;

export const selectProfileUpdateError = (state) =>
    selectAuthState(state).error.updateProfile;

/*

/*

|--------------------------------------------------------------------------
| Memoized Selectors
|--------------------------------------------------------------------------
*/

/**
 * User First Name
 */
export const selectUserFirstName = createSelector(
    [selectUserProfile],
    (profile) => {
        if (!profile) return "";

        return profile.firstName || "";
    }
);

/**
 * User Full Name
 */
export const selectUserFullName = createSelector(
    [selectUserProfile, selectCurrentUser],
    (profile, user) => {
        const source = profile || user;

        if (!source) return "";

        return [
            source.firstName,
            source.lastName
        ].filter(Boolean).join(" ");
    }
);

/**
 * User Initials
 */
export const selectUserInitials = createSelector(
    [selectUserProfile],
    (profile) => {

        if (!profile) return "";

        const first = profile.firstName?.charAt(0) || "";
        const last = profile.lastName?.charAt(0) || "";

        return `${first}${last}`.toUpperCase();
    }
);

/**
 * Does User Have Role?
 */
export const selectHasRole = (role) =>
    createSelector(
        [selectRoles],
        (roles) => roles.includes(role)
    );

/**
 * Does User Have Permission?
 */
export const selectHasPermission = (permission) =>
    createSelector(
        [selectPermissions],
        (permissions) =>
            permissions.includes(permission)
    );

/**
 * Is Admin?
 */
export const selectIsAdmin = createSelector(
    [selectRoles],
    (roles) =>
        roles.includes("SUPER_ADMIN") ||
        roles.includes("SYSTEM_ADMIN")
);

/**
 * Is Retailer?
 */
export const selectIsRetailer = createSelector(
    [selectRoles],
    (roles) =>
        roles.includes("RETAILER")
);

/**
 * Is Producer?
 */
export const selectIsProducer = createSelector(
    [selectRoles],
    (roles) =>
        roles.includes("PRODUCER")
);

/**
 * Is Customer?
 */
export const selectIsCustomer = createSelector(
    [selectRoles],
    (roles) =>
        roles.includes("CUSTOMER")
);

/**
 * Store Count
 */
export const selectStoreCount = createSelector(
    [selectManagedStores],
    (stores) => stores.length
);

/**
 * Authentication Summary
 */
export const selectAuthSummary = createSelector(
    [
        selectCurrentUser,
        selectActiveRole,
        selectStoreCount,
        selectIsAuthenticated
    ],

    ( user, activeRole, storeCount, authenticated ) => ({
        authenticated,
        user,
        activeRole,
        storeCount
    })
);