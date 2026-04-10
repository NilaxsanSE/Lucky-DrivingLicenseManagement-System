import express from 'express';
import {
    createDrivingTrainingSession,
    getAllDrivingTrainingSessions,
    getDrivingTrainingSessionById,
    updateDrivingTrainingSession,
    deleteDrivingTrainingSession,
    getAllDrivingTrainingSessionsWithCount
} from '../controllers/drivingTrainingSessionController.js';
import { authorizeRoles } from "../middleware/authorizeRoles.js";

const drivingTrainingSessionRouter = express.Router();

// Create new Driving Training Session
drivingTrainingSessionRouter.post('/', authorizeRoles("Admin"), createDrivingTrainingSession);

// Get all Driving Training Sessions
drivingTrainingSessionRouter.get('/', getAllDrivingTrainingSessions);

// Get all Driving Training Sessions
drivingTrainingSessionRouter.get('/with-count', getAllDrivingTrainingSessionsWithCount);

// Get a single Driving Training Session
drivingTrainingSessionRouter.get('/:id', getDrivingTrainingSessionById);

// Update a Driving Training Session
drivingTrainingSessionRouter.put('/:id', authorizeRoles("Admin"), updateDrivingTrainingSession);

// Delete a Driving Training Session
drivingTrainingSessionRouter.delete('/:id', authorizeRoles("Admin"), deleteDrivingTrainingSession);

export default drivingTrainingSessionRouter;
