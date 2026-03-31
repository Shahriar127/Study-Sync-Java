import { configureStore } from "@reduxjs/toolkit";
import isLoginSlice from "./isLoginSlice";
import searchValueSlice from "./searchValueSlice";

const store = configureStore({
  reducer: {
    logIn: isLoginSlice,
    search: searchValueSlice,
  },
});

export default store;
