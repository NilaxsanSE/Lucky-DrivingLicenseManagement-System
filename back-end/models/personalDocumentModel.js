import mongoose from "mongoose";

const personalDocumentSchema = new mongoose.Schema({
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
    fileType: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "FileType",
        required: true
    }
});

const personalDocumentModel = mongoose.models.PersonalDocument || mongoose.model('PersonalDocument', personalDocumentSchema);
export default personalDocumentModel;
