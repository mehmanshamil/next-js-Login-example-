import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  productData: [],
};

 export const getData = createAsyncThunk("GetData", async () => {
  try {
    let { data } = await axios.get(
      "https://fakestoreapi.com/products"
    );
    return data;
  } catch (error) {
    console.log(error);
  }
});

export const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getData.fulfilled, (state, action) => {
        state.productData = action.payload
    });
  },
});

export const {} = productSlice.actions;

export default productSlice.reducer;
