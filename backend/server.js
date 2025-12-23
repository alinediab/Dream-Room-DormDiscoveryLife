import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import userRoutes from "./routes/userRoutes.js";
import dormRoutes from "./routes/dormRoutes.js";
import universityRoutes from "./routes/universityRoutes.js";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config();

const app = express();
const mongodbUri = process.env.MONGODB_URL || process.env.MONGO_URI;
if (!mongodbUri) {
  console.error(
    "ERROR: MongoDB connection string not found in environment variables!"
  );
  console.error(
    "Please ensure your .env file contains MONGODB_URL or MONGO_URI"
  );
  process.exit(1);
}
const uploadsDir = path.join(__dirname, "uploads");
console.log("Uploads directory path:", uploadsDir);

if (!fs.existsSync(uploadsDir)) {
  try {
    fs.mkdirSync(uploadsDir, { recursive: true });
  } catch (err) {
    console.error("Error creating uploads directory:", err);
  }
} else {
  try {
    fs.accessSync(uploadsDir, fs.constants.W_OK);
  } catch (err) {
    console.error("Uploads directory is not writable:", err);
  }
}
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/users", userRoutes);
app.use("/api/dorms", dormRoutes);
app.use("/api/university", universityRoutes);

app.use("/uploads", express.static("uploads"));

app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  console.error("Stack:", err.stack);

  const status = err.status || 500;
  const message = err.message || "Something went wrong";

  return res.status(status).json({
    success: false,
    status,
    message,
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
});

const PORT = process.env.PORT || 5000;
mongoose
  .connect(mongodbUri)
  .then(() => {
    console.log("DB Connected successfully");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
    console.error(
      "Please check that your MongoDB connection string is correct and that MongoDB is running"
    );
  });
