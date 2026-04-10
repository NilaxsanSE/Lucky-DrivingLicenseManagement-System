import React, { useEffect, useState } from 'react';
import './LicenceApplication.css';
import { useLocation } from "react-router-dom";
import {
    getUserById,
    getProfileByUserId,
    getMyPersonalDocuments,
    getVehicleTypes,
    createLicenceApplication
} from "../../services/ApiService";
import { getUser } from "../../services/SessionService.js";
import Swal from 'sweetalert2';
import dayjs from "dayjs";
import { useNavigate } from 'react-router-dom';

const categories = [
    "Photo",
    "NIC Front",
    "NIC Back",
    "Passport Front",
    "Passport Back",
    "Birth Certificate Front",
    "Birth Certificate Back",
    "Driving Licence Front",
    "Driving Licence Back"
];

const LicenceApplication = () => {
    const navigate = useNavigate();
    console.log("Begin");
    const userID = getUser()?._id;
    console.log(userID);
    const location = useLocation();
    const { applicationType } = location.state || { applicationType: 'new-license' };

    const [userData, setUserData] = useState(null);
    const [userProfile, setUserProfile] = useState(null);
    const [personalDocuments, setPersonalDocuments] = useState(null);
    const [groupedDocuments, setGroupedDocuments] = useState({});
    const [selectedDocuments, setSelectedDocuments] = useState({});
    const [vehicleTypes, setVehicleTypes] = useState([]);
    const [selectedVehicleType, setSelectedVehicleType] = useState('');

    useEffect(() => {
        if (userID) {
            getUserById(userID).then(response => {
                setUserData(response.data.user);
                console.log(response);
            }).catch(err => console.error(err));

            getProfileByUserId(userID).then(response => {
                setUserProfile(response.data.profile);
            }).catch(err => {
                console.error(err);
                if(err && err.response && !err.response.data.status && err.response.data.message === "Profile not found") {
                    Swal.fire({
                        icon: 'info',
                        title: 'Profile not found',
                        text: "Please navigate to profile section and complete your profile"
                    }).then(value => {
                        navigate("/profile");
                    });
                }
            });

            getMyPersonalDocuments().then(response => {
                const data = response.data.documents;
                setPersonalDocuments(data);

                const grouped = {};
                categories.forEach(category => {
                    grouped[category] = data.filter(doc => doc.fileType.type === category);
                });

                setGroupedDocuments(grouped);
            }).catch(err => console.error(err));

            getVehicleTypes().then(response => {
                const data = response.data;
                console.log(data);
                setVehicleTypes(data);
            }).catch(err => console.error(err));
        }
    }, [userID]);

    const handleDocumentSelect = (category, documentId) => {
        setSelectedDocuments(prev => ({
            ...prev,
            [category]: documentId
        }));
    };




    const handleApply = () => {
        // Check if vehicle type is selected
        if (!selectedVehicleType) {
            Swal.fire({
                icon: 'warning',
                title: 'Vehicle Type Required',
                text: 'Please select a vehicle type before applying.',
            });
            return;
        }

        // Check if userProfile is available
        if (!userProfile || !userProfile._id) {
            Swal.fire({
                icon: 'warning',
                title: 'Profile Incomplete',
                text: 'Please go to profile section and update profile before applying.',
            });
            return;
        }

        // List of required documents (exclude driving license for new applications)
        const requiredDocs = categories.filter(cat => {
            if (applicationType === 'new-license' &&
                (cat === 'Driving Licence Front' || cat === 'Driving Licence Back')) {
                return false;
            }
            return true;
        });

        // Validate if all required documents are selected
        for (let category of requiredDocs) {
            if(category === 'NIC Front' || 'NIC Back' || category === 'Passport Front' || category === 'Passport Back') {

                const hasValidPair = [
                    ['NIC Front', 'NIC Back'],
                    ['Passport Front', 'Passport Back']
                ].some(pair => pair.every(doc => !!selectedDocuments[doc]));

                if (!hasValidPair) {
                    Swal.fire({
                        icon: 'warning',
                        title: 'Missing NIC / Passport',
                        text: "You should upload front and backsides of either nic or possportd",
                    });
                }


            }else {
                if (!selectedDocuments[category]) {
                    Swal.fire({
                        icon: 'warning',
                        title: 'Missing Document',
                        text: `Please select a document for "${category}".`,
                    });
                    return;
                }
            }

        }


        const documentTypeIds = {};
        categories.forEach(category => {
            if (
                applicationType === 'new-license' &&
                (category === 'Driving Licence Front' || category === 'Driving Licence Back')
            ) {
                return; // skip for new-license
            }
            documentTypeIds[category] = selectedDocuments[category];
        });

        // Final payload
        const payload = {
            userId: userID,
            profileId: userProfile._id,
            vehicleTypeId: selectedVehicleType,
            documentTypeIds: documentTypeIds
        };

		let isRenewal = !(applicationType === 'new-license');

        createLicenceApplication(userID, userProfile._id, selectedVehicleType, documentTypeIds, isRenewal).then(response => {
            console.log(response);
            if(response.status === 201) {
                Swal.fire({
                    icon: 'success',
                    title: 'Success',
                    text: 'Application created successfully.',
                }).then(navigate('/'));
            }

        }).catch(err => {
            console.error(err);
            if(err.status === 409) {
                const  data = err.response.data;
                Swal.fire({
                    icon: 'info',
                    title: 'Previous Application Exists',
                    text: `You have already applied for a ${data['vehicleTypeId']['type']} licence on ${dayjs(data['createdAt']).format("YYYY-MM-DD hh:mm A")}.`,
                });
            }
        });

        // Success alert
        // Swal.fire({
        //     icon: 'success',
        //     title: 'All good!',
        //     text: 'Application data is valid. Check the console for the payload.',
        // });

        // Console output
        console.log('Application Payload:', payload);
    };




    const handleCancel = () => {
        console.log("Cancelled");
    };

    return (
        <div className="licence-form">
            <h2>Licence Application</h2>

            {/* Licence Type Selector */}
            <div className="form-row">
                <label>Licence Type:</label>
                <select value={applicationType} disabled>
                    <option value="new-license">New Licence</option>
                    <option value="renewal-license">Renewal Licence</option>
                </select>
            </div>

            {/* Vehicle Type Selector */}
            <div className="form-row">
                <label>Vehicle Type:</label>
                <select
                    value={selectedVehicleType}
                    onChange={(e) => setSelectedVehicleType(e.target.value)}
                >
                    <option value="">Select vehicle type</option>
                    {vehicleTypes.map((vehicle) => (
                        <option key={vehicle._id} value={vehicle._id}>
                            {vehicle.type}
                        </option>
                    ))}
                </select>
            </div>

            {/* Read-only User Details */}
            {userData && userProfile && (
                <>
                    <h3>User Information</h3>
                    <div className="form-row">
                        <label>Full Name:</label>
                        <input type="text" value={`${userData.firstName} ${userData.lastName}`} readOnly />
                    </div>
                    <div className="form-row">
                        <label>Email:</label>
                        <input type="text" value={userData.email} readOnly />
                    </div>
                    <div className="form-row">
                        <label>Mobile:</label>
                        <input type="text" value={userData.mobile} readOnly />
                    </div>
                    <div className="form-row">
                        <label>NIC Number:</label>
                        <input type="text" value={userProfile.nicNumber} readOnly />
                    </div>
                    <div className="form-row">
                        <label>Gender:</label>
                        <input type="text" value={userProfile.gender} readOnly />
                    </div>
                    <div className="form-row">
                        <label>Blood Group:</label>
                        <input type="text" value={userProfile.bloodGroup} readOnly />
                    </div>
                    <div className="form-row">
                        <label>Age:</label>
                        <input type="text" value={userProfile.age} readOnly />
                    </div>
                    <div className="form-row">
                        <label>Address:</label>
                        <input
                            type="text"
                            value={`${userProfile.addressLine1}, ${userProfile.addressLine2}, ${userProfile.city}`}
                            readOnly
                        />
                    </div>
                </>
            )}

            {/* Grouped Document Selects */}
            <h3>Attach Documents</h3>
            {Object.entries(groupedDocuments).map(([category, docs]) => {
                if (
                    applicationType === 'new-license' &&
                    (category === 'Driving Licence Front' || category === 'Driving Licence Back')
                ) {
                    return null;
                }

                return (
                    <div className="form-row" key={category}>
                        <label>{category}:</label>
                        <select onChange={(e) => handleDocumentSelect(category, e.target.value)}>
                            <option value="">Select a document</option>
                            {docs.map(doc => (
                                <option key={doc._id} value={doc._id}>
                                    {doc.name} ({new Date(doc.uploadedDate).toLocaleDateString()})
                                </option>
                            ))}
                        </select>
                    </div>
                );
            })}

            {/* Buttons */}
            <div className="form-row" style={{ marginTop: '20px' }}>
                <button onClick={handleApply}>Apply</button>
                <button onClick={handleCancel}>Cancel</button>
            </div>
        </div>
    );
};

export default LicenceApplication;
