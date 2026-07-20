const express = require("express");
const Skill = require("../models/Skill");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const { addSkill, getMySkills, deleteSkill} = require("../controllers/skillController");

router.post("/add", authMiddleware, addSkill);
router.get("/my-skills", authMiddleware, getMySkills);
// Search students by skill name
router.get("/search/:skillName", authMiddleware, async (req, res) => {
  try {
    const { skillName } = req.params;

    const escapedSkill = skillName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const skills = await Skill.find({
  skillName: {
    $regex: `^${escapedSkill}$`,
    $options: "i",
  },
    }).populate("user", "fullName email");

    res.status(200).json(skills);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
});
router.delete( "/delete/:id", authMiddleware, deleteSkill);
module.exports = router;