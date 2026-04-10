import userSessionEnrollmentModel from '../models/userSessionEnrollmentModel.js';
import userModel from "../models/userModel.js";
import profileModel from "../models/profileModel.js";
import drivingTrainingSessionModel from "../models/drivingTrainingSessionModel.js";
import {sendGmail} from "../services/gmailService.js";
import dayjs from "dayjs";

// Create a new enrollment
export const createEnrollment = async (req, res) => {
    let { userId, sessionId } = req.body;

    if(userId === undefined) {
        userId = req.user.id;
    }

    try {
        // Check if the user and session exist
        const user = await userModel.findById(userId);
        const session = await drivingTrainingSessionModel.findById(sessionId).populate("vehicleType");

        if (!user || !session) {
            return res.status(404).json({ message: 'User or Session not found' });
        }

        // Check if the user is already enrolled in this session
        const existingEnrollment = await userSessionEnrollmentModel.findOne({ userId, sessionId }).populate("sessionId");

        if (existingEnrollment) {
            return res.status(400).json({ message: 'User is already enrolled in this session' });
        }

        // Create new enrollment
        const enrollment = new userSessionEnrollmentModel({
            userId,
            sessionId,
        });

        await enrollment.save();

        if(user.email && user.firstName){
            const emailId = user.email;
            const emailSubject = "Driving Training Session";
            const startTime = dayjs(session.start).format('YYYY-MM-DD hh:mm A');
            const endTime = dayjs(session.end).format('YYYY-MM-DD hh:mm A');
            const emailBody = "Dear " + user.firstName + ",\n" +
                "You have successfully enrolled in " + session.vehicleType.type.toString().toLocaleLowerCase() +
                " driving training session om " + startTime + ".\n\n\nDetails\nVehicle : " +
                session.vehicleType.type.toString().toLocaleLowerCase() + "\n" +
                "Start Time : " + startTime + "\nEnd Time : " + endTime + "\nLocation : " + session.location.toString() + "\n\n\n" +
                "Thank You!\nLucky Learners."
                ;
            await sendGmail(emailId, emailSubject, emailBody);
        }

        return res.status(201).json({ message: 'User successfully enrolled in the session', enrollment });
    } catch (error) {
        console.error('Error enrolling user:', error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
};

// Get all enrollments
export const getAllEnrollments = async (req, res) => {
    try {
        const enrollments = await userSessionEnrollmentModel.find();
        return res.status(200).json(enrollments);
    } catch (error) {
        console.error('Error fetching enrollments:', error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
};

// Get enrollments with user profiles by sessionId
export const getEnrollmentsWithUserProfileBySessionId = async (req, res) => {
    const { sessionId } = req.params;

    try {
        const enrollments = await userSessionEnrollmentModel.find({ sessionId })
            .populate({
                path: 'userId',
                select: 'firstName lastName email mobile'
            })
            .lean(); // Convert to plain JS objects

        if (!enrollments.length) {
            return res.status(404).json({ message: 'No enrollments found for this session' });
        }

        // For each user, fetch their profile manually
        const userIds = enrollments.map(e => e.userId._id);
        const profiles = await profileModel.find({ user: { $in: userIds } })
            .select('bloodGroup age nicNumber gender dateOfBirth emergencyContact addressLine1 addressLine2 city profilePictureUrl user')
            .lean();

        const profileMap = profiles.reduce((acc, profile) => {
            acc[profile.user.toString()] = profile;
            return acc;
        }, {});

        // Merge profile data into enrollments
        const enrollmentsWithProfiles = enrollments.map(enrollment => ({
            ...enrollment,
            userProfile: profileMap[enrollment.userId._id.toString()] || null
        }));

        return res.status(200).json(enrollmentsWithProfiles);
    } catch (error) {
        console.error('Error fetching enrollments with profiles:', error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
};


// Get enrollments with user profiles by userId
export const getEnrollmentsWithUserProfileByUserId = async (req, res) => {
    let { userId } = req.body;
    if(userId === undefined) {
        userId = req.user.id;
    }

    try {
        const enrollments = await userSessionEnrollmentModel.find({ userId })
            .populate({
                path: 'userId',
                select: 'firstName lastName email', // Select user details
                populate: {
                    path: 'profile', // Populate profile data
                    model: 'Profile', // Using Profile model
                    select: 'bloodGroup age nicNumber gender dateOfBirth emergencyContact addressLine1 addressLine2 city profilePictureUrl',
                    strictPopulate:false
                }
            });

        if (!enrollments.length) {
            return res.status(404).json({ message: 'No enrollments found for this user' });
        }

        return res.status(200).json(enrollments);
    } catch (error) {
        console.error('Error fetching enrollments with profiles by user:', error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
};




// Update enrollment attendance
export const updateAttendance = async (req, res) => {
    const { userId, sessionId, attended } = req.body;

    try {
        const enrollment = await userSessionEnrollmentModel.findOne({ userId, sessionId });

        if (!enrollment) {
            return res.status(404).json({ message: 'Enrollment not found' });
        }

        enrollment.attended = attended;
        await enrollment.save();

        return res.status(200).json({ message: 'Attendance updated successfully', enrollment });
    } catch (error) {
        console.error('Error updating attendance:', error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
};

// Delete an enrollment
export const deleteEnrollment = async (req, res) => {
    let { userId, sessionId } = req.params;

    if(userId === undefined) {
        userId = req.user.id;
    }

    try {
        const enrollment = await userSessionEnrollmentModel.findOneAndDelete({ userId, sessionId });

        if (!enrollment) {
            return res.status(404).json({ message: 'Enrollment not found' });
        }

        return res.status(200).json({ message: 'Enrollment deleted successfully' });
    } catch (error) {
        console.error('Error deleting enrollment:', error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
};
