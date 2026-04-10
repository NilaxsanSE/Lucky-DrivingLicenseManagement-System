
import LearningResourceModel from "../models/learningResourceModel.js";
import { PAST_PAPER_FILE_TYPE, LEARNING_MATERIAL_FILE_TYPE } from "../config/db.js";
import fs from "fs";
import path from "path";

export const uploadLearningResource = async (req, res) => {
    try {
        const { type } = req.body;
        const file = req.file;

        if (!file) {
            return res.status(400).json({ success: false, message: "No file uploaded" });
        }

        // Validate file type
        let fileTypeObj;
        if (type === "PastPaper") {
            fileTypeObj = PAST_PAPER_FILE_TYPE;
        } else if (type === "LearningMaterial") {
            fileTypeObj = LEARNING_MATERIAL_FILE_TYPE;
        } else {
            return res.status(400).json({ success: false, message: "Invalid file type" });
        }

        // Build the target path
        const baseDir = process.env.FILE_STORAGE_PATH;
        const targetDir = path.join(baseDir, type);
        if (!fs.existsSync(targetDir)) {
            fs.mkdirSync(targetDir, { recursive: true });
        }

        const fullFilePath = path.join(targetDir, file.originalname);
        fs.renameSync(file.path, fullFilePath);

        // Create DB entry
        const newResource = await LearningResourceModel.create({
            name: file.originalname,
            type: fileTypeObj._id,
            path: fullFilePath,
            description: req.body.description || ""
        });

        res.json({ success: true, resource: newResource });

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Upload failed", error: error.message });
    }
};

export const getAllLearningResources = async (req, res) => {
    try {
        const resources = await LearningResourceModel.find().populate("type");
        res.json({ success: true, resources });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

export const getLearningResourceById = async (req, res) => {
    try {
        const resource = await LearningResourceModel.findById(req.params.resourceId).populate("type");

        if (!resource) {
            return res.status(404).json({ success: false, message: "Resource not found" });
        }

        res.json({ success: true, resource });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

export const downloadLearningResourceById = async (req, res) => {
    try {
        const resource = await LearningResourceModel.findById(req.params.resourceId);

        if (!resource) {
            return res.status(404).json({ success: false, message: "Resource not found" });
        }

        if (!fs.existsSync(resource.path)) {
            return res.status(404).json({ success: false, message: "File not found on server" });
        }

        res.download(resource.path, resource.name);  // triggers file download with original name
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};


export const deleteLearningResource = async (req, res) => {
    try {
        const resource = await LearningResourceModel.findByIdAndDelete(req.params.resourceId);

        if (!resource) {
            return res.status(404).json({ success: false, message: "Resource not found" });
        }

        // Also delete file from storage
        if (fs.existsSync(resource.path)) {
            fs.unlinkSync(resource.path);
        }

        res.json({ success: true, message: "Resource deleted successfully" });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
