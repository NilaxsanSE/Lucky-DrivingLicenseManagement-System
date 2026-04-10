import express from "express";
import {
    createLicenceApplication,
    getAllLicenceApplications,
    getLicenceApplicationById,
    updateLicenceApplication,
    deleteLicenceApplication
} from "../controllers/licenceApplicationController.js";
import { authorizeRoles } from "../middleware/authorizeRoles.js";

const licenceApplicationRouter = express.Router();

licenceApplicationRouter.post("/", createLicenceApplication);
licenceApplicationRouter.get("/", getAllLicenceApplications);
licenceApplicationRouter.get("/:id", getLicenceApplicationById);
licenceApplicationRouter.put("/:id", updateLicenceApplication);
licenceApplicationRouter.delete("/:id", authorizeRoles("Admin"), deleteLicenceApplication);

export default licenceApplicationRouter;
