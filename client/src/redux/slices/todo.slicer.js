import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { postData, getData, putData, deleteData } from "../../utils/fetcherAPI";

const API_URL = import.meta.env.VITE_API_URL;

export const addTask = createAsyncThunk("todo/addTask", async (data) => {
  const result = await postData(`${API_URL}/tasks`, data);
  return result.data;
});

export const getUserAllTasks = createAsyncThunk(
  "todo/getAllTasks",
  async (_, thunkAPI) => {
    const state = thunkAPI.getState();
    const userId = state.user.user.id;

    const result = await getData(`${API_URL}/users/${userId}/tasks`);

    return result;
  }
);

export const updateTask = createAsyncThunk("todo/updateTask", async (data) => {
  const { _id, ...rest } = data;
  const result = await putData(`${API_URL}/tasks/${_id}`, rest);
  return result;
});

export const deleteTask = createAsyncThunk("todo/deleteTask", async (id) => {
  await deleteData(`${API_URL}/tasks/${id}`);
  return { _id: id };
});

export const todoSlice = createSlice({
  name: "todo",
  initialState: {
    allTasks: [],
    orderList: "none",
  },
  reducers: {
    addSorter: (state, action) => {
      state.orderList = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getUserAllTasks.fulfilled, (state, action) => {
      state.allTasks = action.payload;
    });
    builder.addCase(addTask.fulfilled, (state, action) => {
      state.allTasks.push(action.payload);
    });
    builder.addCase(updateTask.fulfilled, (state, action) => {
      state.allTasks = state.allTasks.map((task) =>
        task._id === action.payload._id ? action.payload : task
      );
    });
    builder.addCase(deleteTask.fulfilled, (state, action) => {
      state.allTasks = state.allTasks.filter(
        (task) => task._id !== action.payload._id
      );
    });
  },
});

export const { addSorter } = todoSlice.actions;
export default todoSlice.reducer;
