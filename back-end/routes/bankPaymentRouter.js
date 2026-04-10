import express from "express";
import multer from "multer";
import {
    uploadBankPayment,
    getAllBankPayments,
    getBankPaymentById,
    deleteBankPayment,
    downloadBankPaymentById,
    verifyBankPayment,
    getAllBankPaymentsByUser,
    getAllBankPaymentsByUserEmail
} from "../controllers/bankPaymentController.js";
import { authorizeRoles } from "../middleware/authorizeRoles.js";

const bankPaymentRouter = express.Router();
const upload = multer({ dest: "uploads/tmp/" });

bankPaymentRouter.post("/upload", upload.single("file"), uploadBankPayment);
bankPaymentRouter.get("/", getAllBankPayments);
bankPaymentRouter.get("/:paymentId", getBankPaymentById);
bankPaymentRouter.delete("/:paymentId", deleteBankPayment);
bankPaymentRouter.get("/download/:paymentId", downloadBankPaymentById);
bankPaymentRouter.put("/verify/:paymentId", authorizeRoles("Admin"), verifyBankPayment);
bankPaymentRouter.get("/user/my-payments", getAllBankPaymentsByUser);
bankPaymentRouter.get("/user/email/:userEmail", getAllBankPaymentsByUserEmail);

export default bankPaymentRouter;