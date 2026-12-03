import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api, { getErrorMessage } from "../api";

export const getproducts = createAsyncThunk("product/get", async (params = {}, { rejectWithValue }) => {
  try {
    const result = await api.get("/product", { params });
    return result.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const addproduct = createAsyncThunk("product/add", async (newproduct, { rejectWithValue }) => {
  try {
    const result = await api.post("/product", newproduct);
    return result.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const deleteproduct = createAsyncThunk("product/delete", async (id, { rejectWithValue }) => {
  try {
    const result = await api.delete(`/product/${id}`);
    return result.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const editproduct = createAsyncThunk(
  "product/edit",
  async ({ id, edited }, { rejectWithValue }) => {
    try {
      const result = await api.put(`/product/${id}`, edited);
      return result.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

const initialState = {
  productlist: [],
  status: "idle",
  error: null,
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getproducts.pending, (state) => {
        state.status = "pending";
        state.error = null;
      })
      .addCase(getproducts.fulfilled, (state, action) => {
        state.status = "success";
        state.productlist = action.payload.products;
      })
      .addCase(getproducts.rejected, (state, action) => {
        state.status = "fail";
        state.error = action.payload;
      })
      .addCase(addproduct.fulfilled, (state) => {
        state.error = null;
      })
      .addCase(addproduct.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(editproduct.fulfilled, (state) => {
        state.error = null;
      })
      .addCase(editproduct.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(deleteproduct.fulfilled, (state) => {
        state.error = null;
      })
      .addCase(deleteproduct.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export default productSlice.reducer;
