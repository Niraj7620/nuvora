import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import catalogReducer from "./slices/catalogSlice";
import learningReducer from "./slices/learningSlice";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        catalog: catalogReducer,
        learning: learningReducer,
    },
});