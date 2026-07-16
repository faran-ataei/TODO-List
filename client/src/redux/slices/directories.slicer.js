import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { postData, getData } from "../../utils/fetcherAPI";

const API_URL = import.meta.env.VITE_API_URL;


export const addDirectory = createAsyncThunk("directory/addDirectory", async (data) => {
  const result = await postData(`${API_URL}/directories`, data);
  return result.data;
});

export const getUserAllDirectories = createAsyncThunk(
  "directory/getAllDirectories",
  async (_, thunkAPI) => {
    const state = thunkAPI.getState();
    const userId = state.user.user.id;
    const result = await getData(`${API_URL}/directories/${userId}`);
    return result;
  }
);

export const directorySlice = createSlice({
  name: "directory",
  initialState: {
    directories: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getUserAllDirectories.fulfilled, (state, action) => {
      state.directories = action.payload;
    });
    builder.addCase(addDirectory.fulfilled, (state, action) => {
      state.directories.push(action.payload);
    });
  },
});

export default directorySlice.reducer;