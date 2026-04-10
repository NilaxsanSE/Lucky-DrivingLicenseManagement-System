import express from "express";
import multer from "multer";
import {
    uploadMedicalReport,
    getAllMedicalReports,
    getMedicalReportById,
    deleteMedicalReport,
    downloadMedicalReportById,
    verifyMedicalReport,
    getAllMedicalReportsByUser,
    getAllMedicalReportsByUserEmail
} from "../controllers/medicalReportController.js";
import { authorizeRoles } from "../middleware/authorizeRoles.js";

const medicalReportRouter = express.Router();

const upload = multer({ dest: "uploads/tmp/" });

medicalReportRouter.post("/upload", upload.single("file"), uploadMedicalReport);
medicalReportRouter.get("/", getAllMedicalReports);
medicalReportRouter.get("/:reportId", getMedicalReportById);
medicalReportRouter.delete("/:reportId", deleteMedicalReport);
medicalReportRouter.get("/download/:reportId", downloadMedicalReportById);
medicalReportRouter.put("/verify/:reportId", authorizeRoles("Admin"),  verifyMedicalReport);
medicalReportRouter.get("/user/my-reports", getAllMedicalReportsByUser);
medicalReportRouter.get("/user/email/:userEmail", getAllMedicalReportsByUserEmail);

export default medicalReportRouter;
