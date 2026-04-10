import {isSignedIn, getToken} from './SessionService.js';

import axios from 'axios';

axios.interceptors.request.use(
    (config) => {
        const token = getToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);


const BASE_URL = import.meta.env.VITE_BASE_URL;


//Auth
const AUTH_API_URL = `${BASE_URL}/api/auth`;

export const loginUser = (userData) => axios.post(`${AUTH_API_URL}/login`, userData);

export const registerUser = (userData) => axios.post(`${AUTH_API_URL}/register`, userData);


//users
const USERS_API_URL = `${BASE_URL}/api/users`;

export const getUsers = () => axios.get(`${USERS_API_URL}`);

export const getUsersWithRoles = () => axios.get(`${USERS_API_URL}/with-roles`);

export const getUserById = (id) => axios.get(`${USERS_API_URL}/${id}`);

export const createUser = (userData) => axios.post(`${USERS_API_URL}`, userData);

export const updateUser = (id, userData) => axios.put(`${USERS_API_URL}/${id}`, userData);

export const deleteUser = (id) => axios.delete(`${USERS_API_URL}/${id}`);

// roles
const ROLES_API_URL = `${BASE_URL}/api/roles`;

export const getRoles = () => axios.get(`${ROLES_API_URL}`);

export const getRoleById = (id) => axios.get(`${ROLES_API_URL}/${id}`);

export const createRole = (roleData) => axios.post(`${ROLES_API_URL}`, roleData);

export const updateRole = (id, roleData) => axios.put(`${ROLES_API_URL}/${id}`, roleData);

export const deleteRole = (id) => axios.delete(`${ROLES_API_URL}/${id}`);

//ProfileModel
const PROFILE_API_URL = `${BASE_URL}/api/profiles`;

export const getprofiles = () => axios.get(`${PROFILE_API_URL}`);

export const getProfileByUserId = (userId) => axios.get(`${PROFILE_API_URL}/${userId}`);

export const createProfile = (profileData) => axios.post(`${PROFILE_API_URL}`, profileData);

export const updateProfile = (userId, profileData) => axios.put(`${PROFILE_API_URL}/${userId}`, profileData);

export const deleteProfile = (userId) => axios.delete(`${PROFILE_API_URL}/${userId}`);


// Learning Resources
const LEARNING_RESOURCE_API_URL = `${BASE_URL}/api/learning-resources`;

export const getLearningResources = () => axios.get(`${LEARNING_RESOURCE_API_URL}`);

export const uploadLearningResource = (formData) =>
    axios.post(`${LEARNING_RESOURCE_API_URL}/upload`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });

export const downloadLearningResource = (id) =>
    axios.get(`${LEARNING_RESOURCE_API_URL}/download/${id}`, { responseType: 'blob' });

export const deleteLearningResource = (id) =>
    axios.delete(`${LEARNING_RESOURCE_API_URL}/${id}`);


// Medical Reports
const MEDICAL_REPORT_API_URL = `${BASE_URL}/api/medical-reports`;

export const getAllMedicalReports = () => axios.get(`${MEDICAL_REPORT_API_URL}`);

export const getMedicalReportById = (id) =>
    axios.get(`${MEDICAL_REPORT_API_URL}/${id}`);

export const uploadMedicalReport = (formData) =>
    axios.post(`${MEDICAL_REPORT_API_URL}/upload`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });

export const downloadMedicalReport = (id) =>
    axios.get(`${MEDICAL_REPORT_API_URL}/download/${id}`, { responseType: 'blob' });

export const deleteMedicalReport = (id) =>
    axios.delete(`${MEDICAL_REPORT_API_URL}/${id}`);

export const verifyMedicalReport = (id) =>
    axios.put(`${MEDICAL_REPORT_API_URL}/verify/${id}`);

// token-based
export const getMyMedicalReports = () =>
    axios.get(`${MEDICAL_REPORT_API_URL}/user/my-reports`);

export const getMedicalReportsByUserEmail = (userEmail) =>
    axios.get(`${MEDICAL_REPORT_API_URL}/user/email/${encodeURIComponent(userEmail)}`);

// ================================
// 🚗 Vehicle Types
// ================================
const VEHICLE_TYPE_API_URL = `${BASE_URL}/api/vehicle-types`;

export const getVehicleTypes = () => axios.get(`${VEHICLE_TYPE_API_URL}`);

export const createVehicleType = (vehicleTypeData) => axios.post(`${VEHICLE_TYPE_API_URL}`, vehicleTypeData);

export const updateVehicleType = (id, vehicleTypeData) => axios.put(`${VEHICLE_TYPE_API_URL}/${id}`, vehicleTypeData);

export const deleteVehicleType = (id) => axios.delete(`${VEHICLE_TYPE_API_URL}/${id}`);

// ================================
// 🗓️ Driving Training Sessions
// ================================
const DRIVING_SESSION_API_URL = `${BASE_URL}/api/driving-training-sessions`;

export const getDrivingTrainingSessions = () => axios.get(`${DRIVING_SESSION_API_URL}`);

export const getDrivingTrainingSessionsWithCount = () => axios.get(`${DRIVING_SESSION_API_URL}/with-count`);

export const getDrivingTrainingSessionById = (id) => axios.get(`${DRIVING_SESSION_API_URL}/${id}`);

export const createDrivingTrainingSession = (sessionData) => axios.post(`${DRIVING_SESSION_API_URL}`, sessionData);

export const updateDrivingTrainingSession = (id, sessionData) => axios.put(`${DRIVING_SESSION_API_URL}/${id}`, sessionData);

export const deleteDrivingTrainingSession = (id) => axios.delete(`${DRIVING_SESSION_API_URL}/${id}`);



//user driving training session

const USER_SESSION_API_URL = `${BASE_URL}/api/user-session`;


export const createUserSessionEnrollment = (userId, sessionId) => axios.post(`${USER_SESSION_API_URL}/enroll`, { userId, sessionId });

export const getAllEnrollments = () => axios.get(`${USER_SESSION_API_URL}/enrollments`);

export const getEnrollmentsWithProfileBySessionId = (sessionId) => axios.get(`${USER_SESSION_API_URL}/enrollments/session/${sessionId}`);

export const getEnrollmentsWithProfileByUserId = (userId) => axios.post(`${USER_SESSION_API_URL}/enrollments/user`, {userId});

export const updateAttendance = (userId, sessionId, attended) => axios.put(`${USER_SESSION_API_URL}/enrollments/attendance`, { userId, sessionId, attended });

export const deleteUserSessionEnrollment = (userId, sessionId) => axios.delete(`${USER_SESSION_API_URL}/enrollments/${userId}/${sessionId}`);


// Personal Documents
const PERSONAL_DOCUMENT_API_URL = `${BASE_URL}/api/personal-documents`;

export const getPersonalDocuments = () => axios.get(`${PERSONAL_DOCUMENT_API_URL}`);

export const getPersonalDocumentById = (id) => axios.get(`${PERSONAL_DOCUMENT_API_URL}/${id}`);

export const uploadPersonalDocument = (formData) => axios.post(`${PERSONAL_DOCUMENT_API_URL}/upload`, formData, { headers: { "Content-Type": "multipart/form-data" } });

export const downloadPersonalDocument = (id) => axios.get(`${PERSONAL_DOCUMENT_API_URL}/download/${id}`, { responseType: 'blob' });

export const deletePersonalDocument = (id) => axios.delete(`${PERSONAL_DOCUMENT_API_URL}/${id}`);

export const verifyPersonalDocument = (id) => axios.put(`${PERSONAL_DOCUMENT_API_URL}/verify/${id}`);

// token-based (user-specific)
export const getMyPersonalDocuments = () => axios.get(`${PERSONAL_DOCUMENT_API_URL}/user/my-documents`);

export const getPersonalDocumentsByUserEmail = (userEmail) => axios.get(`${PERSONAL_DOCUMENT_API_URL}/user/email/${encodeURIComponent(userEmail)}`);

//License Applications

const LICENCE_APPLICATIONS_API_URL = `${BASE_URL}/api/licence-applications`;
//{userId, profileId, vehicleTypeId, documentTypeIds}
export const createLicenceApplication = (userId, profileId, vehicleTypeId, documentTypeIds, isRenewal) => axios.post(`${LICENCE_APPLICATIONS_API_URL}`, {userId, profileId, vehicleTypeId, documentTypeIds, isRenewal});

export const getAllLicenceApplications = () => axios.get(`${LICENCE_APPLICATIONS_API_URL}`);

// Bank Payments
const BANK_PAYMENT_API_URL = `${BASE_URL}/api/bank-payments`;

export const getAllBankPayments = () => axios.get(`${BANK_PAYMENT_API_URL}`);

export const getBankPaymentById = (id) =>
    axios.get(`${BANK_PAYMENT_API_URL}/${id}`);

export const uploadBankPayment = (formData) =>
    axios.post(`${BANK_PAYMENT_API_URL}/upload`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });

export const downloadBankPayment = (id) =>
    axios.get(`${BANK_PAYMENT_API_URL}/download/${id}`, { responseType: 'blob' });

export const deleteBankPayment = (id) =>
    axios.delete(`${BANK_PAYMENT_API_URL}/${id}`);

export const verifyBankPayment = (id) =>
    axios.put(`${BANK_PAYMENT_API_URL}/verify/${id}`);

// token-based
export const getMyBankPayments = () =>
    axios.get(`${BANK_PAYMENT_API_URL}/user/my-payments`);

export const getBankPaymentsByUserEmail = (userEmail) =>
    axios.get(`${BANK_PAYMENT_API_URL}/user/email/${encodeURIComponent(userEmail)}`);

// Messages API
const MESSAGES_API_URL = `${BASE_URL}/api/messages`;

// Get all messages
export const getAllMessages = () => axios.get(`${MESSAGES_API_URL}`);

// Get messages by email
export const getMessagesByEmail = (email) =>
    axios.get(`${MESSAGES_API_URL}/email/${encodeURIComponent(email)}`);

// Get messages by mobile
export const getMessagesByMobile = (mobile) =>
    axios.get(`${MESSAGES_API_URL}/mobile/${mobile}`);

// Create/send a new message
export const createMessage = (data) =>
    axios.post(`${MESSAGES_API_URL}`, data);

// Check if unread messages exist by email
export const hasUnreadMessagesByEmail = (email) =>
    axios.get(`${MESSAGES_API_URL}/unread/email/${encodeURIComponent(email)}`);

// Check if any unread messages exist
export const hasAnyUnreadMessages = () =>
    axios.get(`${MESSAGES_API_URL}/unread`);

// Get all unread messages by email and byUser
export const getAllUnreadMessagesByEmailAndByUser = (email, byUser) =>
    axios.get(`${MESSAGES_API_URL}/unread/byUser/email/${encodeURIComponent(email)}/${byUser}`);

// Check if any unread messages exist for byUser=true/false
export const isThereAnyUnreadMessagesByUser = (byUser) =>
    axios.get(`${MESSAGES_API_URL}/unread/byUser/${byUser}`);

// ✅ Mark all messages as read by email and byUser
export const markMessagesReadByEmailAndByUser = (email, byUser) =>
    axios.patch(`${MESSAGES_API_URL}/markRead/email/${encodeURIComponent(email)}/${byUser}`);

// ✅ Delete all messages by email
export const deleteMessagesByEmail = (email) =>
    axios.delete(`${MESSAGES_API_URL}/email/${encodeURIComponent(email)}`);

const MEDICAL_APPLICATIONS_API_URL = `${BASE_URL}/api/medical-applications`;

// Get all medical applications
export const getAllMedicalApplications = () => axios.get(`${MEDICAL_APPLICATIONS_API_URL}`);

// Get a single medical application by ID
export const getMedicalApplicationById = (id) => axios.get(`${MEDICAL_APPLICATIONS_API_URL}/${id}`);

// Create a new medical application
export const createMedicalApplication = (data) => axios.post(`${MEDICAL_APPLICATIONS_API_URL}`, data);

// Update a medical application by ID
export const updateMedicalApplication = (id, data) => axios.put(`${MEDICAL_APPLICATIONS_API_URL}/${id}`, data);

// Delete a medical application by ID
export const deleteMedicalApplicationById = (id) => axios.delete(`${MEDICAL_APPLICATIONS_API_URL}/${id}`);