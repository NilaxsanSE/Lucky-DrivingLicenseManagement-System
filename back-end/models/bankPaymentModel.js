import mongoose from "mongoose";

const bankPaymentSchema = new mongoose.Schema({
    userEmail: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    path: {
        type: String,
        required: true
    },
    uploadedDate: {
        type: Date,
        default: Date.now
    },
    verified: {
        type: Boolean,
        default: false
    },
    verificationDate: {
        type: Date
    },
    verifiedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    amount: {
        type: Number,
        required: true
    },
    bankCode: {
        type: String,
        required: true
    },
    branchCode: {
        type: String,
        required: true
    },
    referenceNumber: {
        type: String,
        required: true
    }
});

const bankPaymentModel = mongoose.models.BankPayment || mongoose.model('BankPayment', bankPaymentSchema);
export default bankPaymentModel;
