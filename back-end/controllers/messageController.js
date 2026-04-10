import Message from "../models/messageModel.js";
import messageModel from "../models/messageModel.js";
import {sendGmail} from "../services/gmailService.js";

// Create a new message
export const createMessage = async (req, res) => {
    try {
        const message = new Message(req.body);
        const savedMessage = await message.save();
        res.status(201).json(savedMessage);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Get all messages
export const getAllMessages = async (req, res) => {
    try {
        const messages = await Message.find();
        res.json(messages);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get messages by email
export const getMessagesByEmail = async (req, res) => {
    try {
        const messages = await Message.find({ email: req.params.email });
        res.json(messages);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get messages by mobile
export const getMessagesByMobile = async (req, res) => {
    try {
        const messages = await Message.find({ mobile: req.params.mobile });
        res.json(messages);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Check if there are any unread messages by email
export const hasUnreadMessagesByEmail = async (req, res) => {
    try {
        const unreadExists = await Message.exists({ email: req.params.email, isRead: false });
        res.json({ unread: !!unreadExists });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Check if there are any unread messages in general
export const hasAnyUnreadMessages = async (req, res) => {
    try {
        const unreadExists = await Message.exists({ isRead: false });
        res.json({ unread: !!unreadExists });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get all unread messages by email and byUser
export const getAllUnreadMessagesByEmailAndByUser = async (req, res) => {

    // const emailId = "rseyo@ou.ac.lk";
    // const emailSubject = "Test Email";
    // const emailBody = "Test Email Body";
    // await sendGmail(emailId, emailSubject, emailBody);

    try {
        const { email, byUser } = req.params;
        const messages = await messageModel.find({
            email: email,
            isRead: false,
            byUser: byUser === "true"  // convert string to boolean
        });
        res.json(messages);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Check if there are any unread messages byUser
export const isThereAnyUnreadMessagesByUser = async (req, res) => {
    try {
        const { byUser } = req.params;
        const exists = await messageModel.exists({
            isRead: false,
            byUser: byUser === "true"
        });
        res.json({ unread: !!exists });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const markMessagesAsReadByEmailAndByUser = async (req, res) => {
    try {
        const { email, byUser } = req.params;
        const result = await Message.updateMany(
            { email, byUser: byUser === "true" },
            { $set: { isRead: true } }
        );
        res.json({ updated: result.modifiedCount });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const deleteMessagesByEmail = async (req, res) => {
    try {
        const { email } = req.params;
        const result = await Message.deleteMany({ email });
        res.json({ deleted: result.deletedCount });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
