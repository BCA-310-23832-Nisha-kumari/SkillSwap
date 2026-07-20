const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const connectionController = require("../controllers/connectionController");

// Get all connections of logged-in user
router.get(
    "/",
    authMiddleware,
    connectionController.getMyConnections
);

module.exports = router;