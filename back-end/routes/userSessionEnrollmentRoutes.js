import express from 'express';

import {
    createEnrollment,
    getAllEnrollments,
    getEnrollmentsWithUserProfileBySessionId,
    updateAttendance,
    deleteEnrollment, getEnrollmentsWithUserProfileByUserId
} from "../controllers/userSessionEnrollmentController.js";
import { authorizeRoles } from "../middleware/authorizeRoles.js";


const userSessionEnrollmentRouter = express.Router();

userSessionEnrollmentRouter.post('/enroll', createEnrollment);
userSessionEnrollmentRouter.get('/enrollments', getAllEnrollments);
userSessionEnrollmentRouter.get('/enrollments/session/:sessionId', getEnrollmentsWithUserProfileBySessionId);
userSessionEnrollmentRouter.post('/enrollments/user', getEnrollmentsWithUserProfileByUserId);
userSessionEnrollmentRouter.put('/enrollments/attendance', updateAttendance);
userSessionEnrollmentRouter.delete('/enrollments/:userId/:sessionId', deleteEnrollment);

export default userSessionEnrollmentRouter;
