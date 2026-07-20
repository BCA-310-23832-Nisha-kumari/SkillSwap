const express = require("express");
const router = express.Router();

const {
    submitRating,
    checkUserRating
} = require("../controllers/ratingController");

const authMiddleware = require("../middleware/authMiddleware");

// Check if logged-in user already rated a student
router.get(
    "/check/:userId",
    authMiddleware,
    checkUserRating
);

// Submit Rating
router.post(
    "/submit",
    authMiddleware,
    submitRating
);

module.exports = router;