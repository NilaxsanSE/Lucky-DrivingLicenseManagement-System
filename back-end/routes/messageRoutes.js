// routes/messageRoutes.js
import express from "express";
import {
    createMessage,
    getAllMessages,
    getMessagesByEmail,
    getMessagesByMobile,
    hasUnreadMessagesByEmail,
    hasAnyUnreadMessages,
    getAllUnreadMessagesByEmailAndByUser,
    isThereAnyUnreadMessagesByUser,
    markMessagesAsReadByEmailAndByUser,
    deleteMessagesByEmail
} from "../controllers/messageController.js";
import { authorizeRoles } from "../middleware/authorizeRoles.js";

const messageRouter = express.Router();

messageRouter.post("/", createMessage);
messageRouter.get("/", getAllMessages);
messageRouter.get("/email/:email", getMessagesByEmail);
messageRouter.get("/mobile/:mobile", getMessagesByMobile);
messageRouter.get("/unread/email/:email", hasUnreadMessagesByEmail);
messageRouter.get("/unread", hasAnyUnreadMessages);
messageRouter.get("/unread/byUser/email/:email/:byUser", getAllUnreadMessagesByEmailAndByUser);
messageRouter.get("/unread/byUser/:byUser", isThereAnyUnreadMessagesByUser);
messageRouter.patch("/markRead/email/:email/:byUser", markMessagesAsReadByEmailAndByUser);
messageRouter.delete("/email/:email", authorizeRoles("Admin"),deleteMessagesByEmail);

export default messageRouter;
