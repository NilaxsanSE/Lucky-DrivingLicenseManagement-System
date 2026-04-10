import express from 'express';
import {
  createMedicalApplication,
  getAllMedicalApplications,
  getMedicalApplicationById,
  updateMedicalApplication,
  deleteMedicalApplication
} from '../controllers/medicalApplicationController.js';

const medicalApplicationRouter = express.Router();

medicalApplicationRouter.post('/', createMedicalApplication);
medicalApplicationRouter.get('/', getAllMedicalApplications);
medicalApplicationRouter.get('/:id', getMedicalApplicationById);
medicalApplicationRouter.put('/:id', updateMedicalApplication);
medicalApplicationRouter.delete('/:id', deleteMedicalApplication);

export default medicalApplicationRouter;
