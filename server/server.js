import express from "express";
import "dotenv/config";
import cors from "cors";
import directoriesRoutes from "./routes/directories.route.js";
import tasksRoutes from "./routes/tasks.route.js";
import connectDB from "./db/connectDB.js";
import cookieParser from "cookie-parser";
import usersRoutes from "./routes/users.route.js";

const app = express();

app.use(
  express.json(),
  express.urlencoded({ extended: true }),
  cors(),
  cookieParser()
);


app.use("/api/users",usersRoutes)
app.use("/api", tasksRoutes);
app.use("/api/directories", directoriesRoutes);



const port = process.env.PORT || 5000;

const start = async () => {
  try {
    await connectDB(process.env.MONGODB_URI);
    app.listen(port, () => {
      console.log(`Server is running on url: http://localhost:${port}`);
    });
  } catch (err) {
    console.log(err);
  }
};

start();