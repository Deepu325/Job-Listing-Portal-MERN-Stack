import EmployerProfile from "../models/EmployerProfile.js";
import Job from "../models/Job.js";
import mongoose from "mongoose";

// @desc    Get current employer profile
// @route   GET /api/v1/profile/employer
// @access  Private (Employer only)
export const getEmployerProfile = async (req, res) => {
    try {
        const profile = await EmployerProfile.findOne({ userId: req.user.userId }).populate("userId", "name email");

        if (!profile) {
            return res.status(404).json({ message: "Profile not found" });
        }

        res.status(200).json(profile);
    } catch (error) {
        console.error(`Get Employer Profile Error: ${error.message}`);
        res.status(500).json({ message: "Server Error" });
    }
};

// @desc    Create or update employer profile
// @route   POST /api/v1/profile/employer
// @access  Private (Employer only)
export const createOrUpdateEmployerProfile = async (req, res) => {
    const {
        companyName,
        companyDescription,
        companyEmail,
        contactPhone,
        location,
        website,
        industry,
        logo
    } = req.body;

    let logoPath = logo;
    if (req.file) {
        logoPath = req.file.path.replace(/\\/g, "/"); // Normalize path for Windows
    }

    // Build profile object
    const profileFields = {
        userId: req.user.userId,
        companyName,
        companyDescription,
        companyEmail,
        contactPhone,
        location,
        website,
        industry,
        logo: logoPath
    };

    try {
        let profile = await EmployerProfile.findOne({ userId: req.user.userId });

        if (profile) {
            // Update
            profile = await EmployerProfile.findOneAndUpdate(
                { userId: req.user.userId },
                { $set: profileFields },
                { new: true }
            );

            // Update all jobs posted by this employer with new company info
            await Job.updateMany(
                { postedBy: req.user.userId },
                {
                    $set: {
                        "company.name": companyName,
                        "company.logo": logoPath
                    }
                }
            );

            return res.status(200).json(profile);
        }

        // Create
        profile = new EmployerProfile(profileFields);
        await profile.save();
        res.status(201).json(profile);

    } catch (error) {
        console.error(`Create Employer Profile Error: ${error.message}`);
        res.status(500).json({ message: "Server Error" });
    }
};

// @desc    Get public employer profile by ID
// @route   GET /api/v1/profile/employer/public/:id
// @access  Public
export const getPublicEmployerProfile = async (req, res) => {
    try {
        const userId = req.params.id;

        const profile = await EmployerProfile.findOne({ userId }).populate("userId", "name email");
        // Cast to ObjectId to match schema
        const jobs = await Job.find({ postedBy: new mongoose.Types.ObjectId(userId) }).sort({ createdAt: -1 });

        if (!profile && jobs.length === 0) {
            return res.status(404).json({ message: "Employer not found" });
        }

        res.status(200).json({
            profile: profile || {
                companyName: "Private Employer",
                companyDescription: "This employer has not set up a detailed profile yet.",
                location: "Not Specified"
            },
            jobs
        });
    } catch (error) {
        console.error(`Get Public Employer Profile Error: ${error.message}`);
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};
