
import express from "express";
import { createUniversityInfo, getUniversityInfo, updateUniversityInfo } from "../controllers/universityController.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

router.get("/", getUniversityInfo);
router.post("/", verifyToken, createUniversityInfo);
router.put("/", verifyToken, updateUniversityInfo);

export default router;
