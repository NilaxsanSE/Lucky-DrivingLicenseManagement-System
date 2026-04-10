// middleware/authorizeRoles.js

export const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user || !req.user.role || !allowedRoles.includes(req.user.role.name)) {
            return res.status(403).json({ success: false, message: "Forbidden - You do not have permission" });
        }
        next();
    };
};


/*
Guideline
import { authorizeRoles } from "../middleware/authorizeRoles.js";
router.get("/", authorizeRoles("Admin"), getAllUsers);

authorizeRoles("Admin")
authorizeRoles("StudentDriver")
authorizeRoles("Admin", "StudentDriver")
 */