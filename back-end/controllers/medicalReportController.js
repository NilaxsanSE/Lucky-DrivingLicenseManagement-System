import MedicalReportModel from "../models/medicalReportModel.js";
import fs from "fs";
import path from "path";
import {sendGmail} from "../services/gmailService.js";

// Upload a medical report
export const uploadMedicalReport = async (req, res) => {
    try {
        const { name, doctorName, hospitalName, userEmail } = req.body;
        const file = req.file;


        if (!file) {
            return res.status(400).json({ success: false, message: "No file uploaded" });
        }

        const baseDir = process.env.FILE_STORAGE_PATH;
        const targetDir = path.join(baseDir, "MedicalReports");
        if (!fs.existsSync(targetDir)) {
            fs.mkdirSync(targetDir, { recursive: true });
        }

        const fullFilePath = path.join(targetDir, file.originalname);
        fs.renameSync(file.path, fullFilePath);

        const newReport = await MedicalReportModel.create({
            userEmail,
            name: file.originalname,
            doctorName,
            hospitalName,
            path: fullFilePath
        });



        res.json({ success: true, report: newReport });

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Upload failed", error: error.message });
    }
};

// Get all medical reports
export const getAllMedicalReports = async (req, res) => {
    try {
        const reports = await MedicalReportModel.find().populate("verifiedBy");
        res.json({ success: true, reports });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get a medical report by ID
export const getMedicalReportById = async (req, res) => {
    try {
        const report = await MedicalReportModel.findById(req.params.reportId).populate("verifiedBy");
        if (!report) {
            return res.status(404).json({ success: false, message: "Report not found" });
        }
        res.json({ success: true, report });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Delete a medical report
export const deleteMedicalReport = async (req, res) => {
    try {
        const report = await MedicalReportModel.findByIdAndDelete(req.params.reportId);
        if (!report) {
            return res.status(404).json({ success: false, message: "Report not found" });
        }

        if (fs.existsSync(report.path)) {
            fs.unlinkSync(report.path);
        }

        res.json({ success: true, message: "Report deleted successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Verify a medical report
export const verifyMedicalReport = async (req, res) => {
    try {
        const report = await MedicalReportModel.findById(req.params.reportId);
        if (!report) {
            return res.status(404).json({ success: false, message: "Report not found" });
        }

        report.verified = true;
        report.verificationDate = new Date();
        report.verifiedBy = req.user._id;

        await report.save();

        if(report && report.userEmail) {
            const emailId = report.userEmail;
            const emailSubject = "Medical report Verified Successfully!";
            const emailBody = "Dear ,\n" +
                "Your medical report " + `${report.name} ( uploaded on ${report.uploadedDate} ) has been verified successfully!`;
            await sendGmail(emailId, emailSubject, emailBody);
        }

        res.json({ success: true, message: "Report verified successfully", report });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


export const getAllMedicalReportsByUser = async (req, res) => {
    try {
        const reports = await MedicalReportModel.find({ userEmail: req.user.email }).populate("verifiedBy");
        res.json({ success: true, reports });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


export const getAllMedicalReportsByUserEmail = async (req, res) => {
    try {
        const reports = await MedicalReportModel.find({ userEmail: req.params.userEmail }).populate("verifiedBy");
        res.json({ success: true, reports });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


// Download a medical report by ID
export const downloadMedicalReportById = async (req, res) => {
    try {
        const report = await MedicalReportModel.findById(req.params.reportId);

        if (!report) {
            return res.status(404).json({ success: false, message: "Report not found" });
        }

        if (!fs.existsSync(report.path)) {
            return res.status(404).json({ success: false, message: "File not found on server" });
        }

        res.download(report.path, `${report.name}.pdf`);  // or original file name if stored
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
