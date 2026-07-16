import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { postData } from "../../utils/fetcherAPI";

const API_URL = import.meta.env.VITE_API_URL;

export const registerNewUser = createAsyncThunk(
  "user/register",
  async (userData, { rejectWithValue }) => {
    try {
      const result = await postData(`${API_URL}/users`, userData);
      if (!result || !result.data) {
        return rejectWithValue(result?.message || "Registration failed");
      }

      return result.data.message;
    } catch (error) {
      return rejectWithValue(
        `Error registering user: ${error.response.data.error}`
      );
    }
  }
);

export const loginUser = createAsyncThunk(
  "user/login",
  async (userData, { rejectWithValue }) => {
    try {
      const result = await postData(`${API_URL}/users/login`, userData);

      if (result.message) {
        return rejectWithValue(result || "Login failed");
      }

      return result.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const resendVerify = createAsyncThunk(
  "user/resendVerify",
  async (userData, { rejectWithValue }) => {
    try {
      const result = await postData(`${API_URL}/users/resend/verification`, userData);

      if (result.message) {
        return rejectWithValue(result || "Something went wrong");
      }
      console.log(result);
      return result.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

const initialValue = {
  token: null,
  user: null,
  isAuthenticating: false,
  isLoading: false,
  error: null,
  message: null,
};

const userSlice = createSlice({
  name: "user",
  initialState: initialValue,
  reducers: {
    logout: (state) => {
      state.token = null;
      state.user = null;
      state.isAuthenticating = false;
      localStorage.removeItem("token");
    },
  },
  extraReducers: (builder) => {
    builder.addCase(registerNewUser.pending, (state) => {
      state.isLoading = true;
      state.isAuthenticating = false;
      state.message = null;
    });
    builder.addCase(registerNewUser.fulfilled, (state, action) => {
      state.isLoading = false;
      state.message = action.payload;
    });
    builder.addCase(registerNewUser.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    });
    builder.addCase(loginUser.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(loginUser.fulfilled, (state, action) => {
      state.isAuthenticating = true;
      state.isLoading = false;
      state.token = action.payload.token;
      state.user = action.payload.user;
      localStorage.setItem("token", action.payload.token);
      state.error = null;
    });
    builder.addCase(loginUser.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload || "Login failed";
    });
    builder.addCase(resendVerify.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(resendVerify.fulfilled, (state, action) => {
      state.isLoading = false;
      console.log(action.payload);
      state.message = action.payload.message;
    });
    builder.addCase(resendVerify.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    });
  },
});

export const { logout } = userSlice.actions;
export default userSlice.reducer;
