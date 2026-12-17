import { createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "../../../services/apiClient";

import {

    createPaymentSession,

    getPaymentSession,

    getPaymentMethods,

    selectPaymentMethod,

    processPayment,

    verifyPayment,

    cancelPayment,

    retryPayment,

    getReceipt,

    getInvoice,

    getPaymentHistory,

    requestRefund,

    getPaymentStatus

} from "./paymentAPI";

/*
|--------------------------------------------------------------------------
| Payment Session
|--------------------------------------------------------------------------
*/

export const createPaymentSessionAction =
createAsyncThunk(

    "payment/createSession",

    async (checkoutSessionId,{rejectWithValue})=>{

        try{

            return await createPaymentSession(
                checkoutSessionId
            );

        }catch(error){

            return rejectWithValue(error.message);

        }

    }

);

export const loadPaymentSession =
createAsyncThunk(

    "payment/loadSession",

    async (sessionId,{rejectWithValue})=>{

        try{

            return await getPaymentSession(
                sessionId
            );

        }catch(error){

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Payment Methods
|--------------------------------------------------------------------------
*/

export const loadPaymentMethods =
createAsyncThunk(

    "payment/loadMethods",

    async (_,{rejectWithValue})=>{

        try{

            return await getPaymentMethods();

        }catch(error){

            return rejectWithValue(error.message);

        }

    }

);

export const selectPaymentMethodAction =
createAsyncThunk(

    "payment/selectMethod",

    async (payload,{rejectWithValue})=>{

        try{

            return await selectPaymentMethod(

                payload.paymentSessionId,

                payload.paymentMethod

            );

        }catch(error){

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Process Payment
|--------------------------------------------------------------------------
*/

export const processPaymentAction =
createAsyncThunk(

    "payment/process",

    async (payload,{rejectWithValue})=>{

        try{

            return await processPayment(payload);

        }catch(error){

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Verify Payment
|--------------------------------------------------------------------------
*/

export const verifyPaymentAction =
createAsyncThunk(

    "payment/verify",

    async (paymentId,{rejectWithValue})=>{

        try{

            return await verifyPayment(paymentId);

        }catch(error){

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Poll Payment Status
|--------------------------------------------------------------------------
*/

export const pollPaymentStatusAction =
createAsyncThunk(

    "payment/status",

    async (paymentId,{rejectWithValue})=>{

        try{

            return await getPaymentStatus(paymentId);

        }catch(error){

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Retry Payment
|--------------------------------------------------------------------------
*/

export const retryPaymentAction =
createAsyncThunk(

    "payment/retry",

    async (paymentId,{rejectWithValue})=>{

        try{

            return await retryPayment(paymentId);

        }catch(error){

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Cancel Payment
|--------------------------------------------------------------------------
*/

export const cancelPaymentAction =
createAsyncThunk(

    "payment/cancel",

    async (paymentId,{rejectWithValue})=>{

        try{

            return await cancelPayment(paymentId);

        }catch(error){

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Receipt & Invoice
|--------------------------------------------------------------------------
*/

export const fetchReceiptAction =
createAsyncThunk(

    "payment/receipt",

    async (paymentId,{rejectWithValue})=>{

        try{

            return await getReceipt(paymentId);

        }catch(error){

            return rejectWithValue(error.message);

        }

    }

);

export const fetchInvoiceAction =
createAsyncThunk(

    "payment/invoice",

    async (paymentId,{rejectWithValue})=>{

        try{

            return await getInvoice(paymentId);

        }catch(error){

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Payment History
|--------------------------------------------------------------------------
*/

export const fetchPaymentHistoryAction =
createAsyncThunk(

    "payment/history",

    async (_,{rejectWithValue})=>{

        try{

            return await getPaymentHistory();

        }catch(error){

            return rejectWithValue(error.message);

        }

    }

);

/*
|--------------------------------------------------------------------------
| Refund
|--------------------------------------------------------------------------
*/

export const requestRefundAction =
createAsyncThunk(

    "payment/refund",

    async (payload,{rejectWithValue})=>{

        try{

            return await requestRefund(

                payload.paymentId,

                payload.reason

            );

        }catch(error){

            return rejectWithValue(error.message);

        }

    }

);

export const confirmPaymentAction =
createAsyncThunk(

    "payment/confirm",

    async (transactionReference,
        {rejectWithValue})=>{

        try{

            return await apiClient.post(

                "/payments/confirm",

                {

                    transactionReference

                }

            );

        }catch(error){

            return rejectWithValue(error.message);

        }

    }

);