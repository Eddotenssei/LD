import express from "express";
import cors from "cors";
import mongoose from "mongoose";

import "dotenv/config"

import authRoutes from "./routes/authRoutes.js";
import todoRoutes from "./routes/todoRoutes.js";

const app = express();
const PORT = 3000;

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://eddotenssei_db_user:NFKow7nf3ZM4aYwm@cluster0.xwssxqv.mongodb.net/"
    );

    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};

app.use(cors());
app.use(express.json());

app.use("/todos", todoRoutes);
app.use("/auth", authRoutes);

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();