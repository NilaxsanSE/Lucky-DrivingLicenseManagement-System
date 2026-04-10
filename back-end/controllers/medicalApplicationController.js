import MedicalApplication from '../models/MedicalApplication.js';

// CREATE Medical Application
export const createMedicalApplication = async (req, res) => {
  console.log(req.body);
  try {
    const medicalApplication = new MedicalApplication(req.body);
    await medicalApplication.save();
    res.status(201).json(medicalApplication);
  } catch (error) {
    console.log(error);
    res.status(400).json({ message: error.message });
  }
};

// READ all Medical Applications
export const getAllMedicalApplications = async (req, res) => {
  try {
    const medicalApplications = await MedicalApplication.find().populate('userId profileId photoId nicFrontId nicBackId passportFrontId passportBackId birthCertificateFrontId birthCertificateBackId');
    res.status(200).json(medicalApplications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// READ single Medical Application by ID
export const getMedicalApplicationById = async (req, res) => {
  try {
    const medicalApplication = await MedicalApplication.findById(req.params.id).populate('userId profileId photoId nicFrontId nicBackId passportFrontId passportBackId birthCertificateFrontId birthCertificateBackId');
    if (!medicalApplication) return res.status(404).json({ message: 'Medical Application not found' });
    res.status(200).json(medicalApplication);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE Medical Application by ID
export const updateMedicalApplication = async (req, res) => {
  try {
    const medicalApplication = await MedicalApplication.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate('userId profileId photoId nicFrontId nicBackId passportFrontId passportBackId birthCertificateFrontId birthCertificateBackId');
    if (!medicalApplication) return res.status(404).json({ message: 'Medical Application not found' });
    res.status(200).json(medicalApplication);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE Medical Application by ID
export const deleteMedicalApplication = async (req, res) => {
  try {
    const medicalApplication = await MedicalApplication.findByIdAndDelete(req.params.id);
    if (!medicalApplication) return res.status(404).json({ message: 'Medical Application not found' });
    res.status(200).json({ message: 'Medical Application deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



