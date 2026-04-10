import express from "express";
import { addFooter, getFooter, updateFooter } from "../controllers/footerController.js";
import { authorizeRoles } from "../middleware/authorizeRoles.js";

const footerRouter = express.Router();

footerRouter.get("/", getFooter);
footerRouter.put("/", updateFooter);
footerRouter.post("/add", addFooter);

export default footerRouter;
