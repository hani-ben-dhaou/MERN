import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api, { getErrorMessage } from "../api";

export const getsuppliers = createAsyncThunk("supplier/get", async (_, { rejectWithValue }) => {
  try {
    const result = await api.get("/supplier");
    return result.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const addsupplier = createAsyncThunk("supplier/add", async (newsupplier, { rejectWithValue }) => {
  try {
    const result = await api.post("/supplier", newsupplier);
    return result.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const deletesupplier = createAsyncThunk("supplier/delete", async (id, { rejectWithValue }) => {
  try {
    const result = await api.delete(`/supplier/${id}`);
    return result.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const editsupplier = createAsyncThunk(
  "supplier/edit",
  async ({ id, edited }, { rejectWithValue }) => {
    try {
      const result = await api.put(`/supplier/${id}`, edited);
      return result.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

const initialState = {
  supplierlist: [],
  status: "idle",
  error: null,
};

const supplierSlice = createSlice({
  name: "supplier",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getsuppliers.pending, (state) => {
        state.status = "pending";
        state.error = null;
      })
      .addCase(getsuppliers.fulfilled, (state, action) => {
        state.status = "success";
        state.supplierlist = action.payload.suppliers;
      })
      .addCase(getsuppliers.rejected, (state, action) => {
        state.status = "fail";
        state.error = action.payload;
      })
      .addCase(addsupplier.fulfilled, (state) => {
        state.error = null;
      })
      .addCase(addsupplier.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(editsupplier.fulfilled, (state) => {
        state.error = null;
      })
      .addCase(editsupplier.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(deletesupplier.fulfilled, (state) => {
        state.error = null;
      })
      .addCase(deletesupplier.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export default supplierSlice.reducer;
