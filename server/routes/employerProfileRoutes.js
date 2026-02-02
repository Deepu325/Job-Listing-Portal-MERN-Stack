import express from "express";
import { getEmployerProfile, updateEmployerProfile, getPublicEmployerProfile } from "../controllers/employerProfileController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.get("/public/:id", getPublicEmployerProfile);

// Protected routes
router.get("/employer", authMiddleware, getEmployerProfile);
router.put("/employer", authMiddleware, updateEmployerProfile);

export default router;
