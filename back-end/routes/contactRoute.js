import express from "express";
import { createContact, getAllContacts, deleteContact } from "../controllers/contactController.js";
import { authorizeRoles } from "../middleware/authorizeRoles.js";

const contactRouter = express.Router();

// Route to create a new contact (send)
contactRouter.post("/msg", createContact);

// Route to get all contacts (list)
contactRouter.get("/listmsg", getAllContacts);

// Route to delete a contact by ID
contactRouter.delete("/:contactId", deleteContact);

export default contactRouter;
