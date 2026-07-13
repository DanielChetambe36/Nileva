import { createSlice } from "@reduxjs/toolkit";

import {

    loginUser,
    registerUser,
    logoutUser,
    refreshAccessToken,
    fetchProfile,
    updateUserProfile,
    fetchPermissions,
    fetchManagedStores,
    switchRole

} from "./authActions";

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

        refresh: false

    },

    error: {

        login: null,

        register: null,

        logout: null,

        profile: null

    }

};

const authSlice = createSlice({

    name: "auth",

    initialState,

    reducers: {

        clearAuthErrors(state){

            Object.keys(state.error).forEach(key=>{

                state.error[key]=null;

            });

        },

        clearSession(){

            return initialState;

        },

        updatePreferences(state,action){

            state.preferences={

                ...state.preferences,

                ...action.payload

            };

        }

    },

    extraReducers:(builder)=>{

        builder

        /*
        ======================================
        LOGIN
        ======================================
        */

        .addCase(loginUser.pending,(state)=>{

            state.loading.login=true;

            state.error.login=null;

        })

        .addCase(loginUser.fulfilled,(state,action)=>{

            state.loading.login=false;

            state.isAuthenticated=true;

            state.accessToken=action.payload.accessToken;

            state.refreshToken=action.payload.refreshToken;

            state.expiresAt=action.payload.expiresAt;

            state.user=action.payload.user;

            state.profile=action.payload.profile;

            state.roles=action.payload.roles || [];

            state.activeRole=action.payload.activeRole;

            state.permissions=action.payload.permissions || [];

        })

        .addCase(loginUser.rejected,(state,action)=>{

            state.loading.login=false;

            state.error.login=action.payload;

        })

        /*
        ======================================
        REGISTER
        ======================================
        */

        .addCase(registerUser.pending,(state)=>{

            state.loading.register=true;

            state.error.register=null;

        })

        .addCase(registerUser.fulfilled,(state)=>{

            state.loading.register=false;

        })

        .addCase(registerUser.rejected,(state,action)=>{

            state.loading.register=false;

            state.error.register=action.payload;

        })

        /*
        ======================================
        PROFILE
        ======================================
        */

        .addCase(fetchProfile.fulfilled,(state,action)=>{

            state.profile=action.payload;

        })

        .addCase(updateUserProfile.fulfilled,(state,action)=>{

            state.profile=action.payload;

        })

        /*
        ======================================
        REFRESH TOKEN
        ======================================
        */

        .addCase(refreshAccessToken.fulfilled,(state,action)=>{

            state.accessToken=action.payload.accessToken;

            state.refreshToken=action.payload.refreshToken;

            state.expiresAt=action.payload.expiresAt;

        })

        /*
        ======================================
        PERMISSIONS
        ======================================
        */

        .addCase(fetchPermissions.fulfilled,(state,action)=>{

            state.permissions=action.payload;

        })

        /*
        ======================================
        STORES
        ======================================
        */

        .addCase(fetchManagedStores.fulfilled,(state,action)=>{

            state.managedStores=action.payload;

        })

        /*
        ======================================
        SWITCH ROLE
        ======================================
        */

        .addCase(switchRole.fulfilled,(state,action)=>{

            state.activeRole=action.payload.role;

            state.permissions=action.payload.permissions;

        })

        /*
        ======================================
        LOGOUT
        ======================================
        */

        .addCase(logoutUser.pending,(state)=>{

            state.loading.logout=true;

        })

        .addCase(logoutUser.fulfilled,()=>{

            return initialState;

        })

        .addCase(logoutUser.rejected,(state,action)=>{

            state.loading.logout=false;

            state.error.logout=action.payload;

        });

    }

});

export const {

    clearAuthErrors,

    clearSession,

    updatePreferences

}=authSlice.actions;

export default authSlice.reducer;