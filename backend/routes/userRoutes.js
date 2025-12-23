
import express from "express";
import { createAdmin, deleteUser, getAllUsers, getUserByUniqueId, getUserInfo, login, logout, signup, updateProfile } from "../controllers/userController.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/me", verifyToken, getUserInfo);
router.put("/profile", verifyToken, updateProfile);
router.post("/logout", logout);
router.get("/uniqueid/:uniqueId", getUserByUniqueId);
router.post("/create-admin", createAdmin);
router.get("/all", verifyToken, getAllUsers);
router.delete("/:userId", verifyToken, deleteUser);

export default router;
