import mongoose from "mongoose";

const userSessionEnrollmentSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User", // Referring to the User model
        required: true
    },
    sessionId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "DrivingTrainingSession", // Referring to the DrivingTrainingSession model
        required: true
    },
    attended: {
        type: Boolean,
        default: false // Default is false, meaning the user hasn't attended yet
    },
}, { timestamps: true });

// Ensure the combination of userId and sessionId is unique
userSessionEnrollmentSchema.index({ userId: 1, sessionId: 1 }, { unique: true });

const UserSessionEnrollmentModel = mongoose.models.UserSessionEnrollment || mongoose.model('UserSessionEnrollment', userSessionEnrollmentSchema);
export default UserSessionEnrollmentModel;
