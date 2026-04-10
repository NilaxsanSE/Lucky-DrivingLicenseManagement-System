import mongoose from "mongoose";

const footerSchema = new mongoose.Schema({
  copyright: { type: String, required: true },
  contactNumber: { type: String, required: true },
  email: { type: String, required: true }
});

const FooterModel = mongoose.model("Footer", footerSchema);

export default FooterModel;
