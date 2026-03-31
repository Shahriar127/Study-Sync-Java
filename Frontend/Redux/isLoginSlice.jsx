import { createSlice } from "@reduxjs/toolkit";
// import { jwt_decode } from 'jwt-decode';
// import { decodeJwt } from "jose";
import jwt from "jwt-simple";

// Try to initialize auth state from localStorage so the app persists login across reloads
const getInitialAuth = () => {
  try {
    const token = localStorage.getItem("token");
    const savedUser = localStorage.getItem("userData");

    if (token) {
      try {
        const user = jwt.decode(token);
        return { token, user };
      } catch (err) {
        // invalid token in storage -> remove it
        console.error("Invalid token in localStorage, clearing:", err);
        localStorage.removeItem("token");
      }
    }

    if (savedUser) {
      try {
        return { token: "", user: JSON.parse(savedUser) };
      } catch (err) {
        console.error("Failed to parse saved userData, clearing:", err);
        localStorage.removeItem("userData");
      }
    }
  } catch (err) {
    // localStorage access may fail in some environments
    console.error("Error reading auth from localStorage:", err);
  }

  return { token: "", user: "" };
};

const initialState = getInitialAuth();

const isLoginSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      const payload = action.payload;
      if (typeof payload === "string") {
        // payload is a raw token string
        try {
          state.token = payload;
          state.user = jwt.decode(payload);
          localStorage.setItem("token", payload);
          localStorage.removeItem("userData");
        } catch (error) {
          console.error("Invalid token:", error);
          state.token = "";
          state.user = "";
          localStorage.removeItem("token");
          localStorage.removeItem("userData");
        }
      } else if (typeof payload === "object") {
        // support three shapes:
        // 1) { token: string, userData: object } -> persist both
        // 2) { token: string } -> persist token and decode user
        // 3) { userData: object } or raw user object -> persist userData only
        if (payload.token && payload.userData) {
          // persist both token and userData
          try {
            state.token = payload.token;
            state.user = payload.userData;
            localStorage.setItem("token", payload.token);
            localStorage.setItem("userData", JSON.stringify(payload.userData));
          } catch (err) {
            console.error("Failed to persist auth:", err);
          }
        } else if (payload.token) {
          try {
            state.token = payload.token;
            state.user = jwt.decode(payload.token);
            localStorage.setItem("token", payload.token);
            localStorage.removeItem("userData");
          } catch (err) {
            console.error("Invalid token payload:", err);
            state.token = "";
            state.user = "";
            localStorage.removeItem("token");
            localStorage.removeItem("userData");
          }
        } else {
          state.user = payload.userData || payload;
          state.token = "";
          localStorage.setItem("userData", JSON.stringify(state.user));
          localStorage.removeItem("token");
        }
      }
    },
    logout: (state) => {
      state.token = "";
      state.user = "";
      localStorage.removeItem("token");
      localStorage.removeItem("userData");
    },
    load: (state) => {
      const token = localStorage.getItem("token");
      const savedUser = localStorage.getItem("userData");

      if (token) {
        try {
          state.token = token;
          state.user = jwt.decode(token);
        } catch (error) {
          console.error("Failed to decode token:", error);
          state.token = "";
          state.user = "";
          localStorage.removeItem("token");
        }
      } else if (savedUser) {
        state.user = JSON.parse(savedUser);
        state.token = "";
      }
    },
  },
});

export default isLoginSlice.reducer;

export const { login, logout, load } = isLoginSlice.actions;
