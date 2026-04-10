import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phonenumber: { type: String, required: true, unique: true },
  message: { type: String, required: true },
});

const contactModel = mongoose.models.Contact || mongoose.model("Contact", contactSchema);

export default contactModel;
