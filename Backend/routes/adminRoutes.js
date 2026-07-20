const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");
const adminController = require("../controllers/adminController");

// Test Route
router.get(
    "/dashboard",
    authMiddleware,
    adminMiddleware,
    (req, res) => {
        res.json({
            success: true,
            message: "Welcome Admin!",
            admin: {
                id: req.user._id,
                name: req.user.name,
                email: req.user.email,
                role: req.user.role
            }
        });
    }
);
router.get(
    "/dashboard/stats",
    authMiddleware,
    adminMiddleware,
    adminController.getDashboardStats
);
router.get(
    "/users",
    authMiddleware,
    adminMiddleware,
    adminController.getAllUsers
);
router.get(
    "/users/:id",
    authMiddleware,
    adminMiddleware,
    adminController.getUserDetails
);
router.delete(
    "/users/:id",
    authMiddleware,
    adminMiddleware,
    adminController.deleteUser
);
router.get(
    "/skills",
    authMiddleware,
    adminMiddleware,
    adminController.getAllSkills
);
router.delete(
    "/skills/:id",
    authMiddleware,
    adminMiddleware,
    adminController.deleteSkill
);

module.exports = router;