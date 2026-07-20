const Rating = require("../models/Rating");
const User = require("../models/User");
const Connection = require("../models/Connection");

// Submit Rating
const submitRating = async (req, res) => {
  try {
    const reviewerId = req.user.id;
    const { revieweeId, rating, feedback } = req.body;

    // Validate required fields
    if (!revieweeId || !rating) {
      return res.status(400).json({
        success: false,
        message: "Reviewee ID and rating are required.",
      });
    }

    // Validate rating range
    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5.",
      });
    }

    // Prevent self rating
    if (reviewerId === revieweeId) {
      return res.status(400).json({
        success: false,
        message: "You cannot rate yourself.",
      });
    }

    // Check if users are connected
    const connection = await Connection.findOne({
      $or: [
        {
          user1: reviewerId,
          user2: revieweeId,
        },
        {
          user1: revieweeId,
          user2: reviewerId,
        },
      ],
    });

    if (!connection) {
      return res.status(403).json({
        success: false,
        message: "You can only rate connected students.",
      });
    }

    // Prevent duplicate ratings
    const existingRating = await Rating.findOne({
      reviewer: reviewerId,
      reviewee: revieweeId,
    });

    if (existingRating) {
      return res.status(400).json({
        success: false,
        message: "You have already rated this student.",
      });
    }

    // Save Rating
    await Rating.create({
      reviewer: reviewerId,
      reviewee: revieweeId,
      rating,
      feedback,
    });

    // Calculate updated average
    const ratings = await Rating.find({
      reviewee: revieweeId,
    });

    const totalReviews = ratings.length;

    const totalRating = ratings.reduce((sum, item) => {
      return sum + item.rating;
    }, 0);

    const averageRating = totalRating / totalReviews;

    // Update User
    await User.findByIdAndUpdate(revieweeId, {
      averageRating: Number(averageRating.toFixed(2)),
      totalReviews,
    });

    return res.status(201).json({
      success: true,
      message: "Rating submitted successfully.",
    });

  } catch (error) {
    console.error("Submit Rating Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// Check if logged-in user already rated a student
const checkUserRating = async (req, res) => {
  try {

    const reviewerId = req.user.id;
    const revieweeId = req.params.userId;

    const rating = await Rating.findOne({
      reviewer: reviewerId,
      reviewee: revieweeId
    });

    res.status(200).json({
      success: true,
      alreadyRated: !!rating
    });

  } catch (error) {

    console.error("Check Rating Error:", error);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }
};

module.exports = {
  submitRating,
  checkUserRating,
};