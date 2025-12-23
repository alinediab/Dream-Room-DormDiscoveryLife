import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { dirname } from "path";
import {
  bookDorm,
  createDorm,
  deleteDorm,
  getAllDorms,
  getDormById,
  updateDorm,
} from "../controllers/dormController.js";
import { verifyToken } from "../middleware/auth.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const uploadsDir = path.join(__dirname, "../uploads");

if (!fs.existsSync(uploadsDir)) {
  try {
    fs.mkdirSync(uploadsDir, { recursive: true });
    console.log("Uploads directory created successfully");
  } catch (err) {
    console.error("Error creating uploads directory:", err);
  }
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + "-" + file.originalname);
  },
});

const upload = multer({ storage: storage });
const router = express.Router();

router.use("/uploads", express.static(uploadsDir));
router.get("/", getAllDorms);
router.post("/book", bookDorm);
router.get("/:id", getDormById);
router.post("/", verifyToken, upload.array("images"), createDorm);
router.put("/:id", verifyToken, upload.array("images"), updateDorm);
router.delete("/:id", verifyToken, deleteDorm);
export default router;
