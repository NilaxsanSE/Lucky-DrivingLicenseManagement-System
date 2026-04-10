import mongoose from "mongoose";

const profileSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true // 1-to-1 relationship with User
    },
    bloodGroup: { type: String },
    age: { type: Number },
    nicNumber: { type: String, unique: true },  // Sri Lankan NIC Number
    gender: { type: String, enum: ["Male", "Female", "Other"] },
    dateOfBirth: { type: Date },
    emergencyContact: { type: String },
    medicalConditions: { type: String },
    addressLine1: { type: String },
    addressLine2: { type: String },
    city: { type: String },
    profilePictureUrl: { type: String } // optional image URL
}, { timestamps: true });

const profileModel = mongoose.models.Profile || mongoose.model("Profile", profileSchema);

export default profileModel;