import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import medicalRouter from "./routes/medicalApplicationRoute.js";
import "dotenv/config";
import dotenv from "dotenv";
import userRouter from "./routes/userRoutes.js";
import contactRouter from "./routes/contactRoute.js";
import footerRouter from "./routes/footerRoute.js";
import profileRouter from "./routes/profileRoutes.js";
import learningResourceRouter from "./routes/learningResourceRouter.js";
import medicalReportRouter from "./routes/medicalReportRouter.js";
import vehicleTypeRoutes from './routes/vehicleTypeRoutes.js';
import { authenticateUser } from "./middleware/authMiddleware.js";
import authRouter from "./routes/authRoute.js";
import drivingTrainingSessionRoutes from "./routes/drivingTrainingSessionRoutes.js";
import vehicleTypeRouter from "./routes/vehicleTypeRoutes.js";
import drivingTrainingSessionRouter from "./routes/drivingTrainingSessionRoutes.js";
import userSessionEnrollmentRoutes from "./routes/userSessionEnrollmentRoutes.js";
import personalDocumentRouter from "./routes/personalDocumentRouter.js";   // ✅ import it here
import roleRouter from "./routes/roleRoutes.js";
import licenceApplicationRouter from "./routes/licenceApplicationRoutes.js";
import bankPaymentRouter from "./routes/bankPaymentRouter.js";
import messageRouter from "./routes/messageRoutes.js";
import medicalApplicationRouter from "./routes/medicalApplicationRoute.js";

dotenv.config();

// App config
const app = express();
const port = 4000;

// Middleware
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));

// DB connection
connectDB();

// Public routes
app.get("/", (req, res) => {
    res.send("API is Working");
});

app.use("/api/auth", authRouter);   // ✅ Public route (login/register)

// Auth middleware — applies to everything below this line
app.use(authenticateUser);

// Protected API Endpoints
app.use("/api/users", userRouter);
app.use("/api/medical", medicalRouter);
app.use("/images", express.static('uploads'));
app.use("/api/profiles", profileRouter);
app.use("/api/roles", roleRouter);
app.use("/api/learning-resources", learningResourceRouter);
app.use("/api/medical-reports", medicalReportRouter);
app.use("/api/contact", contactRouter);
app.use("/api/footer", footerRouter);
app.use('/api/vehicle-types', vehicleTypeRouter);
app.use('/api/driving-training-sessions', drivingTrainingSessionRouter);
app.use('/api/user-session', userSessionEnrollmentRoutes);
app.use('/api/personal-documents', personalDocumentRouter);
app.use('/api/licence-applications', licenceApplicationRouter);
app.use('/api/bank-payments', bankPaymentRouter);
app.use('/api/messages', messageRouter);
app.use('/api/medical-applications', medicalApplicationRouter);



app.listen(port, () => {
    console.log(`Server Started On http://localhost:${port}`);
});
