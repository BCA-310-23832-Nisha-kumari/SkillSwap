const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // This links the skill to a specific User document
      required: true,
    },
    skillName: {
      type: String,
      required: true,
      trim: true, // Removes extra spaces from start/end (e.g. " Node.js " -> "Node.js")
    },
    skillLevel: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      default: "Beginner",
    },
  },
  {
    timestamps: true, // Automatically manages createdAt and updatedAt fields
  }
);

module.exports = mongoose.model("Skill", skillSchema);