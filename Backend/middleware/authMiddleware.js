const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    try {
        let token = req.header("Authorization");

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Access Denied. No Token Provided"
            });
        }

        if (token.startsWith("Bearer ")) {
            token = token.split(" ")[1];
        } else {
            token = token.trim();
        }

        const verified = jwt.verify(token, process.env.JWT_SECRET);

        req.user = verified; 

        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or Expired Token"
        });
    }
};

module.exports = authMiddleware;