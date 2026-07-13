import { createAsyncThunk } from "@reduxjs/toolkit";

import {

    initializeCheckout,

    getAddresses,

    addAddress,

    updateAddress,

    deleteAddress,

    selectAddress,

    getDeliveryOptions,

    selectDeliveryOption,

    applyCoupon,

    removeCoupon,

    updateBillingInfo,

    validateCheckout,

    submitCheckout,

    validateInventory,

    reserveInventory,

    recalculateCheckout,

    getDeliveryEstimate

} from "./checkoutAPI";

/*
|--------------------------------------------------------------------------
| Initialize Checkout
|--------------------------------------------------------------------------
*/

export const initializeCheckoutAction =
createAsyncThunk(

    "checkout/initialize",

    async (_, { rejectWithValue }) => {

        try {

            return await initializeCheckout();

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Addresses
|--------------------------------------------------------------------------
*/

export const loadAddresses =
createAsyncThunk(

    "checkout/loadAddresses",

    async (_, { rejectWithValue }) => {

        try {

            return await getAddresses();

        } catch (error) {

            return rejectWithValue(error.message);

        }

    }

);

export const addAddressAction =
createAsyncThunk(

    "checkout/addAddress",

    async (address,{rejectWithValue})=>{

        try{

            return await addAddress(address);

        }catch(error){

            return rejectWithValue(error.message);

        }

    }

);

export const updateAddressAction =
createAsyncThunk(

    "checkout/updateAddress",

    async ({id,address},{rejectWithValue})=>{

        try{

            return await updateAddress(id,address);

        }catch(error){

            return rejectWithValue(error.message);

        }

    }

);

export const deleteAddressAction =
createAsyncThunk(

    "checkout/deleteAddress",

    async (id,{rejectWithValue})=>{

        try{

            await deleteAddress(id);

            return id;

        }catch(error){

            return rejectWithValue(error.message);

        }

    }

);

export const selectAddressAction =
createAsyncThunk(

    "checkout/selectAddress",

    async (addressId,{rejectWithValue})=>{

        try{

            return await selectAddress(addressId);

        }catch(error){

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Delivery
|--------------------------------------------------------------------------
*/

export const loadDeliveryOptions =
createAsyncThunk(

    "checkout/loadDeliveryOptions",

    async (_,{rejectWithValue})=>{

        try{

            return await getDeliveryOptions();

        }catch(error){

            return rejectWithValue(error.message);

        }

    }

);

export const selectDeliveryAction =
createAsyncThunk(

    "checkout/selectDelivery",

    async (payload,{rejectWithValue})=>{

        try{

            return await selectDeliveryOption(

                payload.shopId,

                payload.deliveryMethodId

            );

        }catch(error){

            return rejectWithValue(error.message);

        }

    }

);

export const estimateDeliveryAction =
createAsyncThunk(

    "checkout/estimateDelivery",

    async (shopId,{rejectWithValue})=>{

        try{

            return await getDeliveryEstimate(shopId);

        }catch(error){

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Coupon
|--------------------------------------------------------------------------
*/

export const applyCouponAction =
createAsyncThunk(

    "checkout/applyCoupon",

    async (coupon,{rejectWithValue})=>{

        try{

            return await applyCoupon(coupon);

        }catch(error){

            return rejectWithValue(error.message);

        }

    }

);

export const removeCouponAction =
createAsyncThunk(

    "checkout/removeCoupon",

    async (_,{rejectWithValue})=>{

        try{

            await removeCoupon();

            return true;

        }catch(error){

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Billing
|--------------------------------------------------------------------------
*/

export const updateBillingAction =
createAsyncThunk(

    "checkout/updateBilling",

    async (billing,{rejectWithValue})=>{

        try{

            return await updateBillingInfo(billing);

        }catch(error){

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Validation
|--------------------------------------------------------------------------
*/

export const validateInventoryAction =
createAsyncThunk(

    "checkout/validateInventory",

    async (_,{rejectWithValue})=>{

        try{

            return await validateInventory();

        }catch(error){

            return rejectWithValue(error.message);

        }

    }

);

export const validateCheckoutAction =
createAsyncThunk(

    "checkout/validate",

    async (_,{rejectWithValue})=>{

        try{

            return await validateCheckout();

        }catch(error){

            return rejectWithValue(error.message);

        }

    }

);

export const reserveInventoryAction =
createAsyncThunk(

    "checkout/reserveInventory",

    async (_,{rejectWithValue})=>{

        try{

            return await reserveInventory();

        }catch(error){

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Pricing
|--------------------------------------------------------------------------
*/

export const recalculateCheckoutAction =
createAsyncThunk(

    "checkout/recalculate",

    async (_,{rejectWithValue})=>{

        try{

            return await recalculateCheckout();

        }catch(error){

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Submit Checkout
|--------------------------------------------------------------------------
*/

export const submitCheckoutAction =
createAsyncThunk(

    "checkout/submit",

    async (payload,{rejectWithValue})=>{

        try{

            return await submitCheckout(payload);

        }catch(error){

            return rejectWithValue(error.message);

        }

    }

);