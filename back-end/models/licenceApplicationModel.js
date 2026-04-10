import mongoose from "mongoose";

const licenceApplicationSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    profileId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Profile',
        required: true
    },
    isRenewal: {
        type: Boolean,
        required: true
    },
    vehicleTypeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'VehicleType',
        required: true
    },
    photoId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'PersonalDocument',
        required: true
    },
    nicFrontId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'PersonalDocument',
        required: true
    },
    nicBackId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'PersonalDocument',
        required: true
    },
    passportFrontId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'PersonalDocument'
    },
    passportBackId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'PersonalDocument'
    },
    birthCertificateFrontId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'PersonalDocument'
    },
    birthCertificateBackId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'PersonalDocument'
    },
    drivingLicenceFrontId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'PersonalDocument'
    },
    drivingLicenceBackId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'PersonalDocument'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const licenceApplicationModel = mongoose.models.LicenceApplication || mongoose.model("LicenceApplication", licenceApplicationSchema);

export default licenceApplicationModel;