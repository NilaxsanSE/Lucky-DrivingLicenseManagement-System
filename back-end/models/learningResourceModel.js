import mongoose from "mongoose";

const learningResourceSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    type: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'FileType',
        required: true
    },
    path: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    uploadedDate: {
        type: Date,
        default: Date.now
    }
});

const learningResourceModel =  mongoose.models.LearningResource || mongoose.model('LearningResource', learningResourceSchema);
export default learningResourceModel;
