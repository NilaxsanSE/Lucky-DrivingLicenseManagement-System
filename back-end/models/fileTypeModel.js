import mongoose from "mongoose";

const fileTypeSchema = new mongoose.Schema({
    type: {
        type: String,
        required: true,
        unique: true
    }
});

const fileTypeModel =  mongoose.models.FileType || mongoose.model('FileType', fileTypeSchema);
export default fileTypeModel;
