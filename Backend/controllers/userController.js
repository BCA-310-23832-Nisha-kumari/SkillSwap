const User = require("../models/User");
const Rating = require("../models/Rating");

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.status(200).json(user);

  } catch (error) {
    res.status(500).json({
      message: "Server Error"
    });
  }
};

const getUserById = async (req, res) => {

  try {

    const user = await User.findById(req.params.userId).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.status(200).json(user);

  } catch (error) {

    res.status(500).json({
      message: "Server Error"
    });

  }

};

const updateProfile = async (req, res) => {

  try {

    const { college, branch, semester } = req.body;

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    user.college = college;
    user.branch = branch;
    user.semester = semester;

    await user.save();

    res.status(200).json({
      message: "Profile updated successfully",
      user
    });

  } catch (error) {

    res.status(500).json({
      message: "Server Error"
    });

  }

};

// Get Reviews of a Student
const getUserReviews = async (req, res) => {

  try {

    const user = await User.findById(req.params.userId)
      .select("fullName averageRating totalReviews");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    const reviews = await Rating.find({
      reviewee: req.params.userId
    })
      .populate("reviewer", "fullName profilePhoto")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      user,
      reviews
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};

module.exports = {
  getProfile,
  getUserById,
  updateProfile,
  getUserReviews
};