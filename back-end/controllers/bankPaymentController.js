import bankPaymentModel from "../models/bankPaymentModel.js";
import fs from "fs";
import path from "path";
import {sendGmail} from "../services/gmailService.js";

// Upload a bank payment
export const uploadBankPayment = async (req, res) => {
    try {
        const { amount, bankCode, branchCode, userEmail, referenceNumber } = req.body;
        const file = req.file;

        if (!file) {
            return res.status(400).json({ success: false, message: "No file uploaded" });
        }

        const baseDir = process.env.FILE_STORAGE_PATH;
        const targetDir = path.join(baseDir, "BankPayments");
        if (!fs.existsSync(targetDir)) {
            fs.mkdirSync(targetDir, { recursive: true });
        }

        const fullFilePath = path.join(targetDir, file.originalname);
        fs.renameSync(file.path, fullFilePath);

        const newPayment = await bankPaymentModel.create({
            userEmail,
            name: file.originalname,
            amount,
            bankCode,
            branchCode,
            referenceNumber,
            path: fullFilePath
        });

        if(newPayment && newPayment.userEmail) {
            const emailId = newPayment.userEmail;
            const emailSubject = "Payment Uploaded Successfully!";
            const emailBody = "Dear ,\n" +
                "Your payment of Rs " + `${newPayment.amount} has been Uploaded successfully!\n` +
                "The verification of your payment will be done manually and \nyou will be informed " +
                "via email upon verification of your payment. ";
            await sendGmail(emailId, emailSubject, emailBody);
        }


        res.json({ success: true, payment: newPayment });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Upload failed", error: error.message });
    }
};

// Get all bank payments
export const getAllBankPayments = async (req, res) => {
    try {
        const payments = await bankPaymentModel.find().populate("verifiedBy");
        res.json({ success: true, payments });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get a bank payment by ID
export const getBankPaymentById = async (req, res) => {
    try {
        const payment = await bankPaymentModel.findById(req.params.paymentId).populate("verifiedBy");
        if (!payment) {
            return res.status(404).json({ success: false, message: "Payment not found" });
        }
        res.json({ success: true, payment });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Delete a bank payment
export const deleteBankPayment = async (req, res) => {
    try {
        const payment = await bankPaymentModel.findByIdAndDelete(req.params.paymentId);
        if (!payment) {
            return res.status(404).json({ success: false, message: "Payment not found" });
        }

        if (fs.existsSync(payment.path)) {
            fs.unlinkSync(payment.path);
        }

        res.json({ success: true, message: "Payment deleted successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Verify a bank payment
export const verifyBankPayment = async (req, res) => {
    try {
        const payment = await bankPaymentModel.findById(req.params.paymentId);

        if(payment && payment.userEmail) {
            const emailId = payment.userEmail;
            const emailSubject = "Payment Verified Successfully!";
            const emailBody = "Dear ,\n" +
                "Your payment of Rs " + `${payment.amount} has been verified successfully!`;
            await sendGmail(emailId, emailSubject, emailBody);
        }

        if (!payment) {
            return res.status(404).json({ success: false, message: "Payment not found" });
        }

        payment.verified = true;
        payment.verificationDate = new Date();
        payment.verifiedBy = req.user._id;

        await payment.save();

        res.json({ success: true, message: "Payment verified successfully", payment });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get all bank payments by current user
export const getAllBankPaymentsByUser = async (req, res) => {
    try {
        console.log(req.user.email);
        const payments = await bankPaymentModel.find({ userEmail: req.user.email }).populate("verifiedBy");
        res.json({ success: true, payments });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get all bank payments by user email
export const getAllBankPaymentsByUserEmail = async (req, res) => {
    try {
        const payments = await bankPaymentModel.find({ userEmail: req.params.userEmail }).populate("verifiedBy");
        res.json({ success: true, payments });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Download a bank payment file
export const downloadBankPaymentById = async (req, res) => {
    try {
        const payment = await bankPaymentModel.findById(req.params.paymentId);

        if (!payment) {
            return res.status(404).json({ success: false, message: "Payment not found" });
        }

        if (!fs.existsSync(payment.path)) {
            return res.status(404).json({ success: false, message: "File not found on server" });
        }

        res.download(payment.path, `${payment.name}.pdf`);
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
