import mongoose from "mongoose";

const vehicleTypeSchema = new mongoose.Schema({
    type: {
        type: String,
        required: true,
        unique: true
    }
});

const vehicleTypeModel = mongoose.models.VehicleType || mongoose.model('VehicleType', vehicleTypeSchema);
export default vehicleTypeModel;
