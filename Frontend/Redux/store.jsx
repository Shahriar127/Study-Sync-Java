import { configureStore } from "@reduxjs/toolkit";
import isLoginSlice from "./isLoginSlice";
import searchValueSlice from "./searchValueSlice";
import notificationReducer from "./notificationSlice";

const store = configureStore({
  reducer: {
    logIn: isLoginSlice,
    search: searchValueSlice,
    notifications: notificationReducer,
  },
});

export default store;
