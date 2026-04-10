import mongoose from "mongoose";
const medicalReportSchema = new mongoose.Schema({
    userEmail: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    doctorName: {
        type: String,
        required: true
    },
    hospitalName: {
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
});

const medicalReportModel =  mongoose.models.MedicalReport || mongoose.model('MedicalReport', medicalReportSchema);
export default medicalReportModel;

