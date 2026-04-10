import profileModel from "../models/profileModel.js";
import mongoose from "mongoose";

export const getProfileByUserId = async (req, res) => {
    const { userId } = req.params;
    console.log("userId", userId);

    try {
        const profile = await profileModel.findOne({ user: new mongoose.Types.ObjectId(userId) });

        if (!profile) {
            return res.status(404).json({ success: false, message: "Profile not found" });
        }

        res.json({ success: true, profile });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const createProfile = async (req, res) => {
    const { userId, bloodGroup, age, nicNumber, gender, dateOfBirth, emergencyContact, medicalConditions, addressLine1, addressLine2, city, profilePictureUrl } = req.body;

    console.log(req.body);
    console.log(userId);
    console.log(bloodGroup);

    try {
        const existing = await profileModel.findOne({ userId });
        if (existing) {
            return res.status(400).json({ success: false, message: "Profile already exists for this user" });
        }

        const newProfile = new profileModel({
            user: new mongoose.Types.ObjectId(userId),
            bloodGroup,
            age,
            nicNumber,
            gender,
            dateOfBirth,
            emergencyContact,
            medicalConditions,
            addressLine1,
            addressLine2,
            city,
            profilePictureUrl
        });

        const savedProfile = await newProfile.save();
        res.status(201).json({ success: true, profile: savedProfile });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const updateProfile = async (req, res) => {
    const { userId } = req.params;

    try {
        const updatedProfile = await profileModel.findOneAndUpdate(
            { user: new mongoose.Types.ObjectId(userId) },
            { $set: req.body },
            { new:true, runValidators: true }
        );

        if (!updatedProfile) {
            return res.status(404).json({ success: false, message: "Profile not found" });
        }

        res.json({ success: true, profile: updatedProfile });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const deleteProfile = async (req, res) => {
    const { userId } = req.params;

    try {
        const deletedProfile = await profileModel.findOneAndDelete({ userId });

        if (!deletedProfile) {
            return res.status(404).json({ success: false, message: "Profile not found" });
        }

        res.json({ success: true, message: "Profile deleted successfully" });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
