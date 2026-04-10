import FooterModel from "../models/footerModel.js";

export const addFooter = async (req, res) => {
    try {
        const { copyright, contactNumber, email } = req.body;

        const newFooter = new Footer({
            copyright,
            contactNumber,
            email
        });

        await newFooter.save();
        res.status(201).json({ success: true, message: "Footer added successfully", data: newFooter });

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get Footer Data
export const getFooter = async (req, res) => {
  try {
    const footer = await FooterModel.findOne(); // Get the first record
    res.status(200).json(footer);
  } catch (error) {
    res.status(500).json({ message: "Error fetching footer data", error });
  }
};

// Update Footer Data
export const updateFooter = async (req, res) => {
  try {
    const { copyright, contactNumber, email } = req.body;
    const updatedFooter = await FooterModel.findOneAndUpdate(
      {}, // Find first available document
      { copyright, contactNumber, email },
      { new: true, upsert: true }
    );
    res.status(200).json(updatedFooter);
  } catch (error) {
    res.status(500).json({ message: "Error updating footer", error });
  }
};
