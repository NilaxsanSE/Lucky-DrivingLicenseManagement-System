import express from "express";
import multer from "multer";
import {
    uploadLearningResource,
    getAllLearningResources,
    getLearningResourceById,
    deleteLearningResource, downloadLearningResourceById
} from "../controllers/learningResourceController.js";
import { authorizeRoles } from "../middleware/authorizeRoles.js";

const learningResourceRouter = express.Router();

const upload = multer({ dest: "uploads/tmp/" }); // Temporary location before moving

learningResourceRouter.post("/upload", authorizeRoles("Admin"), upload.single("file"), uploadLearningResource);
learningResourceRouter.get("/", getAllLearningResources);
learningResourceRouter.get("/:resourceId", getLearningResourceById);
learningResourceRouter.delete("/:resourceId", authorizeRoles("Admin"), deleteLearningResource);
learningResourceRouter.get("/download/:resourceId", downloadLearningResourceById);   // <-- added download route


export default learningResourceRouter;
