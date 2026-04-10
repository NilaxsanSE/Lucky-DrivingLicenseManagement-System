import express from "express";
import {
    createRole,
    getAllRoles,
    getRoleById,
    updateRole,
    deleteRole
} from "../controllers/roleController.js";
import { authorizeRoles } from "../middleware/authorizeRoles.js";

const roleRouter = express.Router();

roleRouter.post("/", createRole);
roleRouter.get("/", getAllRoles);
roleRouter.get("/:roleId", getRoleById);
roleRouter.put("/:roleId", authorizeRoles("Admin"), updateRole);
roleRouter.delete("/:roleId", authorizeRoles("Admin"), deleteRole);

export default roleRouter;
