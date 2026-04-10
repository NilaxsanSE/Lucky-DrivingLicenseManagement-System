import mongoose from "mongoose";

const MedicalApplicationSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    profileId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Profile',
        required: true
    },
    date: { type: Date, required: true },
    photoId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'PersonalDocument',
        required: true
    },
    nicFrontId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'PersonalDocument',
        required: true
    },
    nicBackId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'PersonalDocument',
        required: true
    },
    passportFrontId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'PersonalDocument',
        required: true
    },
    passportBackId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'PersonalDocument',
        required: true
    },
    birthCertificateFrontId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'PersonalDocument',
        required: true
    },
    birthCertificateBackId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'PersonalDocument',
        required: true
    },
    createdAt: { type: Date, default: Date.now }
});

const MedicalApplication = mongoose.models.MedicalApplication || mongoose.model("MedicalApplication", MedicalApplicationSchema);
export default MedicalApplication;
