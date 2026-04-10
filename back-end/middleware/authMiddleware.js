import jwt from "jsonwebtoken";
import userModel from "../models/userModel.js";
//authenticationMiddleware

export const authenticateUser = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ success: false, message: "Unauthorized - No token provided" });
        }

        const token = authHeader.split(" ")[1];

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Fetch user details
        const user = await userModel.findById(decoded.id).populate("role");

        if (!user) {
            return res.status(401).json({ success: false, message: "Unauthorized - User not found" });
        }

        // Attach user to request object
        req.user = user;

        next();
    } catch (error) {
        console.log(error);
        res.status(401).json({ success: false, message: "Unauthorized - Invalid token", error: error.message });
    }
};
