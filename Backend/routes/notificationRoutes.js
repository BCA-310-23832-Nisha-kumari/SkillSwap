const express = require("express");
const router = express.Router();

const {
    getNotifications,
    markAllAsRead,
} = require("../controllers/notificationController");

const authMiddleware = require("../middleware/authMiddleware");

// Get all notifications
router.get("/", authMiddleware, getNotifications);

// Mark all notifications as read
router.put(
    "/read",
    authMiddleware,
    markAllAsRead
);

module.exports = router;