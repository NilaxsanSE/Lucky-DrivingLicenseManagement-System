// messageModel.js
import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
    message: { type: String, required: true },
    email: { type: String },
    mobile: { type: String },
    sentDate: { type: Date, default: Date.now },
    readDate: { type: Date },
    isRead: { type: Boolean, default: false },
    byUser: { type: Boolean, default: true }
});

const messageModel = mongoose.models.Message || mongoose.model("Message", messageSchema);
export default messageModel;
