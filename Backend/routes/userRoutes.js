const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    getProfile,
    getUserById,
    updateProfile,
    getUserReviews
} = require("../controllers/userController");

// Logged-in user's profile
router.get("/profile", authMiddleware, getProfile);

// Update logged-in user's profile
router.put("/profile", authMiddleware, updateProfile);

// Get reviews of a student
router.get("/:userId/reviews", authMiddleware, getUserReviews);

// Get any student's profile by ID
router.get("/:userId", authMiddleware, getUserById);

module.exports = router;