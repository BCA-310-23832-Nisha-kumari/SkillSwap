const express = require("express");
const router = express.Router();

const {
    sendMessage,
    getConversation,
} = require("../controllers/chatController");

const authMiddleware = require("../middleware/authMiddleware");

// Send Message
router.post("/send", authMiddleware, sendMessage);

// Get Conversation
router.get("/conversation/:userId", authMiddleware, getConversation);

module.exports = router;