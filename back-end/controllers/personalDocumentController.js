import personalDocumentModel from "../models/personalDocumentModel.js";
import fs from "fs";
import path from "path";


import {
    PHOTO_FILE_TYPE,
    NIC_FRONT_FILE_TYPE,
    NIC_BACK_FILE_TYPE,
    PASSPORT_FRONT_FILE_TYPE,
    PASSPORT_BACK_FILE_TYPE,
    BIRTH_CERTIFICATE_FRONT_FILE_TYPE,
    BIRTH_CERTIFICATE_BACK_FILE_TYPE,
    DRIVING_LICENCE_FRONT_FILE_TYPE,
    DRIVING_LICENCE_BACK_FILE_TYPE
} from "../config/db.js";
import {sendGmail} from "../services/gmailService.js"; // adjust path if needed


// Upload a personal document
export const uploadPersonalDocument = async (req, res) => {
    try {
        const { fileType, fileName } = req.body;
        const file = req.file;

        if (!file) {
            return res.status(400).json({ success: false, message: "No file uploaded" });
        }

        // Validate and map fileType string to fileType object
        let fileTypeObj;
        if (fileType === "Photo") {
            fileTypeObj = PHOTO_FILE_TYPE;
        } else if (fileType === "NIC Front") {
            fileTypeObj = NIC_FRONT_FILE_TYPE;
        } else if (fileType === "NIC Back") {
            fileTypeObj = NIC_BACK_FILE_TYPE;
        } else if (fileType === "Passport Front") {
            fileTypeObj = PASSPORT_FRONT_FILE_TYPE;
        } else if (fileType === "Passport Back") {
            fileTypeObj = PASSPORT_BACK_FILE_TYPE;
        } else if (fileType === "Birth Certificate Front") {
            fileTypeObj = BIRTH_CERTIFICATE_FRONT_FILE_TYPE;
        } else if (fileType === "Birth Certificate Back") {
            fileTypeObj = BIRTH_CERTIFICATE_BACK_FILE_TYPE;
        } else if (fileType === "Driving Licence Front") {
            fileTypeObj = DRIVING_LICENCE_FRONT_FILE_TYPE;
        } else if (fileType === "Driving Licence Back") {
            fileTypeObj = DRIVING_LICENCE_BACK_FILE_TYPE;
        } else {
            return res.status(400).json({ success: false, message: "Invalid file type" });
        }

        // Build the target path
        const baseDir = process.env.FILE_STORAGE_PATH;
        const targetDir = path.join(baseDir, "PersonalDocuments", fileType.replace(/\s/g, "_"));
        if (!fs.existsSync(targetDir)) {
            fs.mkdirSync(targetDir, { recursive: true });
        }

        const fullFilePath = path.join(targetDir, fileName || file.originalname);
        fs.renameSync(file.path, fullFilePath);

        // Create DB entry
        const newDocument = await personalDocumentModel.create({
            userEmail: req.user.email,
            name: fileName || file.originalname,
            fileType: fileTypeObj._id,
            path: fullFilePath
        });

        res.json({ success: true, document: newDocument });

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Upload failed", error: error.message });
    }
};

// Get all personal documents
export const getAllPersonalDocuments = async (req, res) => {
    try {
        const documents = await personalDocumentModel.find().populate(["verifiedBy", "fileType"]);
        res.json({ success: true, documents });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get a personal document by ID
export const getPersonalDocumentById = async (req, res) => {
    try {
        const document = await personalDocumentModel.findById(req.params.documentId).populate(["verifiedBy", "fileType"]);
        if (!document) {
            return res.status(404).json({ success: false, message: "Document not found" });
        }
        res.json({ success: true, document });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Download a personal document
export const downloadPersonalDocumentById = async (req, res) => {
    try {
        const document = await personalDocumentModel.findById(req.params.documentId);

        if (!document) {
            return res.status(404).json({ success: false, message: "Document not found" });
        }

        if (!fs.existsSync(document.path)) {
            return res.status(404).json({ success: false, message: "File not found on server" });
        }

        res.download(document.path, document.name);
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Delete a personal document
export const deletePersonalDocument = async (req, res) => {
    try {
        const document = await personalDocumentModel.findByIdAndDelete(req.params.documentId);
        if (!document) {
            return res.status(404).json({ success: false, message: "Document not found" });
        }

        if (fs.existsSync(document.path)) {
            fs.unlinkSync(document.path);
        }

        res.json({ success: true, message: "Document deleted successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Verify a personal document
export const verifyPersonalDocument = async (req, res) => {
    try {
        const document = await personalDocumentModel.findById(req.params.documentId).populate("fileType");
        if (!document) {
            return res.status(404).json({ success: false, message: "Document not found" });
        }

        document.verified = true;
        document.verificationDate = new Date();
        document.verifiedBy = req.user._id;

        await document.save();

        if(document && document.userEmail) {
            const emailId = document.userEmail;
            const emailSubject = document.fileType.type.toString() + " Verified Successfully!";
            const emailBody = "Dear ,\n" +
                "Your " + `${document.fileType.type.toString().toLocaleLowerCase()} with filename  ${document.name} ( uploaded on ${document.uploadedDate} ) has been verified successfully!`;
            await sendGmail(emailId, emailSubject, emailBody);
        }


        res.json({ success: true, message: "Document verified successfully", document });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getAllPersonalDocumentsByUser = async (req, res) => {
    try {
        const documents = await personalDocumentModel.find({ userEmail: req.user.email }).populate(["verifiedBy", "fileType"]);
        res.json({ success: true, documents });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getAllPersonalDocumentsByUserEmail = async (req, res) => {
    try {
        const documents = await personalDocumentModel.find({ userEmail: req.params.userEmail }).populate(["verifiedBy", "fileType"]);
        res.json({ success: true, documents });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
