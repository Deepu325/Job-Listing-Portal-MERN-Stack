import express from "express";
import { getEmployerProfile, createOrUpdateEmployerProfile, getPublicEmployerProfile } from "../controllers/employerProfileController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";
import { imageUpload } from "../middleware/uploadMiddleware.js";

const router = express.Router();

// Public Routes
router.get("/public/:id", getPublicEmployerProfile);

// Protected Routes (Employer Only)
router.use(authMiddleware);
router.use(authorize(["Employer"]));

router.get("/", getEmployerProfile);
router.post("/", imageUpload.single('file'), createOrUpdateEmployerProfile);

export default router;
