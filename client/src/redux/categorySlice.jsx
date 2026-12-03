import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api, { getErrorMessage } from "../api";

export const getcategories = createAsyncThunk("category/get", async (_, { rejectWithValue }) => {
  try {
    const result = await api.get("/category");
    return result.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const addcategory = createAsyncThunk("category/add", async (newcategory, { rejectWithValue }) => {
  try {
    const result = await api.post("/category", newcategory);
    return result.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const deletecategory = createAsyncThunk("category/delete", async (id, { rejectWithValue }) => {
  try {
    const result = await api.delete(`/category/${id}`);
    return result.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const editcategory = createAsyncThunk(
  "category/edit",
  async ({ id, edited }, { rejectWithValue }) => {
    try {
      const result = await api.put(`/category/${id}`, edited);
      return result.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

const initialState = {
  categorylist: [],
  status: "idle",
  error: null,
};

const categorySlice = createSlice({
  name: "category",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getcategories.pending, (state) => {
        state.status = "pending";
        state.error = null;
      })
      .addCase(getcategories.fulfilled, (state, action) => {
        state.status = "success";
        state.categorylist = action.payload.categories;
      })
      .addCase(getcategories.rejected, (state, action) => {
        state.status = "fail";
        state.error = action.payload;
      })
      .addCase(addcategory.fulfilled, (state) => {
        state.error = null;
      })
      .addCase(addcategory.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(editcategory.fulfilled, (state) => {
        state.error = null;
      })
      .addCase(editcategory.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(deletecategory.fulfilled, (state) => {
        state.error = null;
      })
      .addCase(deletecategory.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export default categorySlice.reducer;
