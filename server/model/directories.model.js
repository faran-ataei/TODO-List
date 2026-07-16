import mongoose from "mongoose";

const directorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
});

const Directory = mongoose.model("Directory", directorySchema);
export default Directory;