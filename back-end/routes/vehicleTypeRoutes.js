import express from 'express';
import {
    createVehicleType,
    getAllVehicleTypes,
    getVehicleTypeById,
    updateVehicleType,
    deleteVehicleType
} from '../controllers/vehicleTypeController.js';
import { authorizeRoles } from "../middleware/authorizeRoles.js";

const vehicleTypeRouter = express.Router();


vehicleTypeRouter.post('/', authorizeRoles("Admin"), createVehicleType);
vehicleTypeRouter.get('/', getAllVehicleTypes);
vehicleTypeRouter.get('/:id', getVehicleTypeById);
vehicleTypeRouter.put('/:id', authorizeRoles("Admin"), updateVehicleType);
vehicleTypeRouter.delete('/:id', authorizeRoles("Admin"), deleteVehicleType);

export default vehicleTypeRouter;
