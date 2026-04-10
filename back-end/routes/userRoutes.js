import express from "express";
import {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser, getAllUsersWithRoles
} from "../controllers/userController.js";  //  Ensure deleteUser is imported
import { authorizeRoles } from "../middleware/authorizeRoles.js";

const userRouter = express.Router();

userRouter.get("/", getAllUsers);
userRouter.get("/with-roles", getAllUsersWithRoles);
userRouter.get("/:userId", getUserById);
userRouter.put("/:userId", updateUser);
userRouter.delete("/:userId", authorizeRoles("Admin"), deleteUser);


export default userRouter;  //  Ensure default export
