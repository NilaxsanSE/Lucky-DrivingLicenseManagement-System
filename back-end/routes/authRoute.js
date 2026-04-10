import express from "express";
import {
    loginUser,
    registerUser
} from "../controllers/authController.js";
import { authorizeRoles } from "../middleware/authorizeRoles.js";

const authRouter = express.Router();

authRouter.post("/register", registerUser);
authRouter.post("/login", loginUser);

export default authRouter;