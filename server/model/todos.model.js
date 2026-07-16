import mongoose from "mongoose";

const todos = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    completed: {
        type: Boolean,
        default: false,
    },
    important: {
        type: Boolean,
        default: false
    },
    directory: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Directory",
        required: true,
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    deadline: {
        type: Date,
        required: true,
    },
    description: {
        type: String,
        default: "",
    }
});

const Todo = mongoose.model("Todo", todos);
export default Todo;