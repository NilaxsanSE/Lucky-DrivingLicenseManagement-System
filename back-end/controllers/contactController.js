import contactModel from "../models/contactModel.js";

// Send/Submit a new contact (create)
export const createContact = async (req, res) => {
  const { name, phonenumber, message } = req.body;

  try {
    // Create a new contact
    const newContact = new contactModel({
      name,
      phonenumber,
      message,
    });

    // Save the contact to the database
    await newContact.save();
    res.status(201).json({ Success: true, message: "Contact submitted successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ Success: false, message: "Error submitting contact", error: error.message });
  }
};

// List all contacts
export const getAllContacts = async (req, res) => {
  try {
    // Retrieve all contacts from the database
    const contacts = await contactModel.find();
    res.status(200).json({ Success: true, contacts });
  } catch (error) {
    console.log(error);
    res.status(500).json({ Success: false, message: "Error fetching contacts", error: error.message });
  }
};

// Delete a contact by ID
export const deleteContact = async (req, res) => {
  const { contactId } = req.params;

  try {
    // Check if the contact ID is valid
    const deletedContact = await contactModel.findByIdAndDelete(contactId);

    // If no contact was found, return an error
    if (!deletedContact) {
      return res.status(404).json({ Success: false, message: "Contact not found" });
    }

    // If the contact is successfully deleted, return a success message
    res.status(200).json({ Success: true, message: "Contact deleted successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ Success: false, message: "Error deleting contact", error: error.message });
  }
};
