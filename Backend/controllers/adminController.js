const User = require("../models/User");
const Skill = require("../models/Skill");
const SwapRequest = require("../models/SwapRequest");
const Connection = require("../models/Connection");
const Rating = require("../models/Rating");

exports.getDashboardStats = async (req, res) => {
    try {
        const [
            totalUsers,
            totalSkills,
            totalRequests,
            totalConnections,
            totalRatings,
            pendingRequests
        ] = await Promise.all([
            User.countDocuments(),
            Skill.countDocuments(),
            SwapRequest.countDocuments(),
            Connection.countDocuments(),
            Rating.countDocuments(),
            SwapRequest.countDocuments({ status: "pending" })
        ]);

        res.status(200).json({
            success: true,
            stats: {
                totalUsers,
                totalSkills,
                totalRequests,
                totalConnections,
                totalRatings,
                pendingRequests
            }
        });

    } catch (error) {
        console.error("Admin Dashboard Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to load dashboard statistics."
        });
    }
};
exports.getAllUsers = async (req, res) => {
    try {

        const users = await User.find()
            .select("-password")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: users.length,
            users
        });

    } catch (error) {

        console.error("Get All Users Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch users."
        });

    }
};

// ==============================
// Get Single User Details (Admin)
// ==============================
exports.getUserDetails = async (req, res) => {

    try {

        const { id } = req.params;

        const user = await User.findById(id).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        const skills = await Skill.find({ user: id });

        return res.status(200).json({
            success: true,
            user,
            skills
        });

    } catch (error) {

        console.error("Get User Details Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch user details."
        });

    }

};

exports.deleteUser = async (req, res) => {

    try {

        const { id } = req.params;

        // Prevent admin from deleting themselves
        if (req.user.id === id) {
            return res.status(400).json({
                success: false,
                message: "You cannot delete your own account."
            });
        }

        const user = await User.findById(id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        const deletedSkills = await Skill.deleteMany({ user: id });
        console.log("Deleted Skills:", deletedSkills);

        // Delete all ratings given by the user
        await Rating.deleteMany({ reviewer: id });
        // Delete all connections involving the user
       await Connection.deleteMany({
    $or: [
        { user1: id },
        { user2: id }
    ]
});

// Delete all swap requests involving the user
await SwapRequest.deleteMany({
    $or: [
        { senderId: id },
        { receiverId: id }
    ]
});

// Finally delete the user
await User.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            message: "User deleted successfully."
        });

    } catch (error) {

    console.error("DELETE USER ERROR:");
    console.error(error);

    res.status(500).json({
        success: false,
        message: error.message
    });

}

};
exports.getAllSkills = async (req, res) => {

    try {

        const skills = await Skill.find()
            .populate("user", "fullName email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: skills.length,
            skills
        });

    } catch (error) {

        console.error("Get Skills Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch skills."
        });

    }

};
// ==============================
// Delete Skill (Admin)
// ==============================
exports.deleteSkill = async (req, res) => {

    try {

        const { id } = req.params;

        const skill = await Skill.findById(id);

        if (!skill) {
            return res.status(404).json({
                success: false,
                message: "Skill not found."
            });
        }

        await Skill.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: "Skill deleted successfully."
        });

    } catch (error) {

        console.error("Delete Skill Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to delete skill."
        });

    }

};