import { createSlice } from "@reduxjs/toolkit";

const initialState = {

    items: [],

    saveForLater: [],

    loading: false,

    error: null,
};

const wishlistSlice = createSlice({

    name: "wishlist",

    initialState,

    reducers: {

        addToWishlist(state, action) {

            const exists = state.items.find(
                item => item.productId === action.payload.productId
            );

            if (!exists) {

                state.items.push(action.payload);

            }

        },

        removeFromWishlist(state, action) {

            state.items = state.items.filter(
                item => item.productId !== action.payload
            );

        },

        toggleWishlist(state, action) {

            const exists = state.items.find(
                item => item.productId === action.payload.productId
            );

            if (exists) {

                state.items = state.items.filter(
                    item => item.productId !== action.payload.productId
                );

            } else {

                state.items.push(action.payload);

            }

        },

        clearWishlist(state) {

            state.items = [];

        },

        saveItemForLater(state, action) {

            state.saveForLater.push(action.payload);

        },

        removeSavedItem(state, action) {

            state.saveForLater =
                state.saveForLater.filter(
                    item => item.productId !== action.payload
                );

        },

        clearSavedItems(state) {

            state.saveForLater = [];

        }

    }

});

export const {

    addToWishlist,

    removeFromWishlist,

    toggleWishlist,

    clearWishlist,

    saveItemForLater,

    removeSavedItem,

    clearSavedItems

} = wishlistSlice.actions;

export default wishlistSlice.reducer;