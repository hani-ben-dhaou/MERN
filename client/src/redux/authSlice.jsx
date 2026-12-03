import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api, { getErrorMessage } from "../api";

const USER_STORAGE_KEY = "magasin_user";

const readStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem(USER_STORAGE_KEY)) || null;
  } catch {
    return null;
  }
};

export const register = createAsyncThunk("auth/register", async (data, { rejectWithValue }) => {
  try {
    const result = await api.post("/auth/register", data);
    return result.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const login = createAsyncThunk("auth/login", async (data, { rejectWithValue }) => {
  try {
    const result = await api.post("/auth/login", data);
    return result.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

const initialState = {
  user: readStoredUser(),
  status: "idle",
  error: null,
};

const persistSession = (state, payload) => {
  state.user = payload.user;
  state.status = "success";
  state.error = null;
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(payload.user));
};

const clearSession = (state) => {
  state.user = null;
  state.status = "idle";
  state.error = null;
  localStorage.removeItem(USER_STORAGE_KEY);
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: clearSession,
    clearAuthError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(register.pending, (state) => {
        state.status = "pending";
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        persistSession(state, action.payload);
      })
      .addCase(register.rejected, (state, action) => {
        state.status = "fail";
        state.error = action.payload;
      })
      .addCase(login.pending, (state) => {
        state.status = "pending";
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        persistSession(state, action.payload);
      })
      .addCase(login.rejected, (state, action) => {
        state.status = "fail";
        state.error = action.payload;
      });
  },
});

export const { logout, clearAuthError } = authSlice.actions;

export default authSlice.reducer;
