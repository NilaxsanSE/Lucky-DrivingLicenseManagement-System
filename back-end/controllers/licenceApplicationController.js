import LicenceApplication from "../models/licenceApplicationModel.js";
import dayjs from "dayjs";
import {sendGmail} from "../services/gmailService.js";
import licenceApplicationModel from "../models/licenceApplicationModel.js";

// Create a new licence application
export const createLicenceApplication = async (req, res) => {
    try {

        console.log(req.body);

        const existingApplication = await licenceApplicationModel.findOne({
            userId: req.body['userId'],
            vehicleTypeId: req.body['vehicleTypeId']
        }).populate('vehicleTypeId');

        if (existingApplication) {
            return res.status(409).json(existingApplication);
        }


        const documentTypeIds = req.body['documentTypeIds'];

        if(documentTypeIds['Photo']){
            req.body['photoId'] = documentTypeIds['Photo'];
        }
        if(documentTypeIds['NIC Front']){
            req.body['nicFrontId'] = documentTypeIds['NIC Front'];
        }
        if(documentTypeIds['NIC Back']){
            req.body['nicBackId'] = documentTypeIds['NIC Back'];
        }
        if(documentTypeIds['Passport Front']){
            req.body['passportFrontId'] = documentTypeIds['Passport Front'];
        }
        if(documentTypeIds['Passport Back']){
            req.body['passportBackId'] = documentTypeIds['Passport Back'];
        }
        if(documentTypeIds['Birth Certificate Front']){
            req.body['birthCertificateFrontId'] = documentTypeIds['Birth Certificate Front'];
        }
        if(documentTypeIds['Birth Certificate Back']){
            req.body['birthCertificateBackId'] = documentTypeIds['Birth Certificate Back'];
        }
        if(documentTypeIds['Driving Licence Front']){
            req.body['drivingLicenceFrontId'] = documentTypeIds['Driving Licence Front'];
        }
        if(documentTypeIds['Driving Licence Back']){
            req.body['drivingLicenceBackId'] = documentTypeIds['Driving Licence Back'];
        }


        const newApplication = new licenceApplicationModel(req.body);
        const saved = await (await newApplication.save()).populate(['userId', 'vehicleTypeId']);

        if(saved.userId && saved.userId.email && saved.userId.firstName){

            const user = saved.userId;
            const vehicle = saved.vehicleTypeId.type;
            const emailId = user.email;
            const emailSubject = "Driving Licence Application";
            const licenceType = saved.isRenewal ? 'renewal' : '';

            const emailBody = "Dear " + user.firstName + ",\n" +
                "Your driving licence " + licenceType + " application for " + vehicle + "\n" +
                "has been submitted successfully!\n\n\n" +
                "Thank You!\nLucky Learners.";
            await sendGmail(emailId, emailSubject, emailBody);
        }


        res.status(201).json(saved);
    } catch (err) {
        console.error("Error creating licence application:", err);
        res.status(500).json({ error: "Failed to create application." });
    }
};

// Get all licence applications
export const getAllLicenceApplications = async (req, res) => {
    try {
        const applications = await LicenceApplication.find()
            .populate("userId")
            .populate("profileId")
            .populate("vehicleTypeId")
            .populate("photoId nicFrontId nicBackId passportFrontId passportBackId birthCertificateFrontId birthCertificateBackId drivingLicenceFrontId drivingLicenceBackId");
        res.json(applications);
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Failed to fetch applications." });
    }
};

// Get one licence application by ID
export const getLicenceApplicationById = async (req, res) => {
    try {
        const app = await LicenceApplication.findById(req.params.id)
            .populate("userId")
            .populate("profileId")
            .populate("vehicleTypeId")
            .populate("photoId nicFrontId nicBackId passportFrontId passportBackId birthCertificateFrontId birthCertificateBackId drivingLicenceFrontId drivingLicenceBackId");

        if (!app) return res.status(404).json({ error: "Application not found." });
        res.json(app);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch application." });
    }
};

// Update licence application
export const updateLicenceApplication = async (req, res) => {
    try {
        const updated = await LicenceApplication.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!updated) return res.status(404).json({ error: "Application not found." });
        res.json(updated);
    } catch (err) {
        res.status(500).json({ error: "Failed to update application." });
    }
};

// Delete licence application
export const deleteLicenceApplication = async (req, res) => {
    try {
        const deleted = await LicenceApplication.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ error: "Application not found." });
        res.json({ message: "Application deleted successfully." });
    } catch (err) {
        res.status(500).json({ error: "Failed to delete application." });
    }
};
