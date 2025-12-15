import { configureStore } from "@reduxjs/toolkit";
import userAuthReducer from "./slice/usuario/authSlice";

export const store = configureStore({
  reducer: {
    authUser: userAuthReducer,

   
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;