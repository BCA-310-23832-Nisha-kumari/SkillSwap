const Skill = require("../models/Skill");

const addSkill = async (req, res) => {
    try {
        const { skillName, skillLevel } = req.body;

        if (!skillName) {
            return res.status(400).json({
                success: false,
                message: "Skill name is required"
            });
        }

        const newSkill = new Skill({
            user: req.user.id, // Extracted from verified JWT token payload
            skillName,
            skillLevel
        });

        await newSkill.save();

        res.status(201).json({
            success: true,
            message: "Skill Added Successfully",
            skill: newSkill
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
 const getMySkills = async (req, res) => {
    try {
        // Finds all skills where user matches the logged-in user's ID from JWT
        const skills = await Skill.find({ user: req.user.id });

        res.status(200).json({
            success: true,
            skills
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const deleteSkill = async (req, res) => {
    try {
        const skill = await Skill.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!skill) {
            return res.status(404).json({
                success: false,
                message: "Skill Not Found"
            });
        }
        await Skill.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "Skill Deleted Successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
module.exports = { 
    addSkill, 
    getMySkills, 
    deleteSkill
};