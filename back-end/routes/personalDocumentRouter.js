import express from "express";
import multer from "multer";
import {
    uploadPersonalDocument,
    getAllPersonalDocuments,
    getPersonalDocumentById,
    deletePersonalDocument,
    downloadPersonalDocumentById,
    verifyPersonalDocument,
    getAllPersonalDocumentsByUser,
    getAllPersonalDocumentsByUserEmail
} from "../controllers/personalDocumentController.js";
import { authorizeRoles } from "../middleware/authorizeRoles.js";

const personalDocumentRouter = express.Router();

const upload = multer({ dest: "uploads/tmp/" });

personalDocumentRouter.post("/upload", upload.single("file"), uploadPersonalDocument);
personalDocumentRouter.get("/", getAllPersonalDocuments);
personalDocumentRouter.get("/:documentId", getPersonalDocumentById);
personalDocumentRouter.delete("/:documentId", deletePersonalDocument);
personalDocumentRouter.get("/download/:documentId", downloadPersonalDocumentById);
personalDocumentRouter.put("/verify/:documentId", authorizeRoles("Admin"), verifyPersonalDocument);
personalDocumentRouter.get("/user/my-documents", getAllPersonalDocumentsByUser);
personalDocumentRouter.get("/user/email/:userEmail", getAllPersonalDocumentsByUserEmail);

export default personalDocumentRouter;
