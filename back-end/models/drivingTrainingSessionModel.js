import mongoose from "mongoose";
import userSessionEnrollmentModel from "./userSessionEnrollmentModel.js";

const drivingTrainingSessionSchema = new mongoose.Schema({
    location: {
        type: String,
        required: true
    },
    vehicleType: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "VehicleType",
        required: true
    },
    start: {
        type: Date,
        required: true
    },
    end: {
        type: Date,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});


const drivingTrainingSessionModel = mongoose.models.DrivingTrainingSession || mongoose.model('DrivingTrainingSession', drivingTrainingSessionSchema);
export default drivingTrainingSessionModel;
