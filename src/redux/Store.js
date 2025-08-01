import { configureStore } from "@reduxjs/toolkit";
import CartReducer from "./slices/CardSlice";

export const store=configureStore({
    reducer:{
        cart:CartReducer,

    },
});