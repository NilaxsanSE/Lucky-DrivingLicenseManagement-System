import drivingTrainingSessionModel from '../models/drivingTrainingSessionModel.js';
import vehicleTypeModel from "../models/vehicleTypeModel.js";
import userSessionEnrollmentModel from "../models/userSessionEnrollmentModel.js";
// CREATE a Driving Training Session
export const createDrivingTrainingSession = async (req, res) => {
    try {
        const { location, vehicleType, start, end } = req.body;
        const newSession = new drivingTrainingSessionModel({
            location,
            vehicleType,
            start,
            end
        });
        await newSession.save();
        res.status(201).json(newSession);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// GET ALL Driving Training Sessions
export const getAllDrivingTrainingSessions = async (req, res) => {
    try {
        const sessions = await drivingTrainingSessionModel.find()
            .populate('vehicleType'); // populate vehicle details
        res.status(200).json(sessions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// GET ALL Driving Training Sessions with Enrolled Count
export const getAllDrivingTrainingSessionsWithCount = async (req, res) => {
    try {
        // Fetch all sessions
        const sessions = await drivingTrainingSessionModel.find()
            .populate('vehicleType'); // populate vehicle details

        // For each session, find how many users are enrolled
        const sessionsWithCount = await Promise.all(
            sessions.map(async (session) => {
                const enrolledCount = await userSessionEnrollmentModel.countDocuments({ sessionId: session._id });
                return {
                    ...session.toObject(),
                    enrolledCount
                };
            })
        );

        res.status(200).json(sessionsWithCount);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// GET SINGLE Driving Training Session by ID
export const getDrivingTrainingSessionById = async (req, res) => {
    try {
        const session = await drivingTrainingSessionModel.findById(req.params.id)
            .populate('vehicleType');
        if (!session) {
            return res.status(404).json({ message: 'Session not found' });
        }
        res.status(200).json(session);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE Driving Training Session
export const updateDrivingTrainingSession = async (req, res) => {
    try {
        const { location, vehicleType, start, end } = req.body;
        const updatedSession = await drivingTrainingSessionModel.findByIdAndUpdate(
            req.params.id,
            { location, vehicleType, start, end },
            { new: true }
        ).populate('vehicleType');

        if (!updatedSession) {
            return res.status(404).json({ message: 'Session not found' });
        }
        res.status(200).json(updatedSession);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// DELETE Driving Training Session
export const deleteDrivingTrainingSession = async (req, res) => {
    try {
        const deletedSession = await drivingTrainingSessionModel.findByIdAndDelete(req.params.id);
        if (!deletedSession) {
            return res.status(404).json({ message: 'Session not found' });
        }
        res.status(200).json({ message: 'Session deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
