import { configureStore } from "@reduxjs/toolkit";
import todoSlice from "../slices/todo.slicer";
import userReducer from "../slices/user.slicer";
import directorySlice  from "../slices/directories.slicer";

const store = configureStore({
  reducer: {
    directory: directorySlice,
    user: userReducer,
    todo: todoSlice,
  },
});

export default store;
