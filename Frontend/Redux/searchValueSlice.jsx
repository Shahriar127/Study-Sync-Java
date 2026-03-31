import { createSlice } from "@reduxjs/toolkit";

const searchValueSlice = createSlice({
  name: "search",
  initialState: {
    value: "",
  },
  reducers: {
    setValue: (state, action) => {
      state.value = action.payload;
    },
  },
});

export const { setValue } = searchValueSlice.actions;
export default searchValueSlice.reducer;
