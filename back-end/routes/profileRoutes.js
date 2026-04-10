import express from "express";
import {
    getProfileByUserId,
    createProfile,
    updateProfile,
    deleteProfile
} from "../controllers/profileController.js";
import { authorizeRoles } from "../middleware/authorizeRoles.js";

const profileRouter = express.Router();

profileRouter.get("/:userId", getProfileByUserId);
profileRouter.post("/", createProfile);
profileRouter.put("/:userId", updateProfile);
profileRouter.delete("/:userId", authorizeRoles("Admin"), deleteProfile);

export default profileRouter;
