import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {getUserById, getProfileByUserId, updateProfile, updateUser, createProfile} from "../../services/ApiService.js"
import {getUser} from "../../services/SessionService.js"
import axios from "axios";
import "./Profile.css";
import Swal from "sweetalert2";

let profileExists = false;
let userId = '';
let user = {};
let profile = {};

const Profile = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        mobile: "",
        bloodGroup: "",
        age: "",
        nicNumber: "",
        gender: "",
        dateOfBirth: "",
        emergencyContact: "",
        medicalConditions: "",
        addressLine1: "",
        addressLine2: "",
        city: "",
        profilePictureUrl: ""
    });

    useEffect(() => {
        // Fetch user and profile data on load
        const fetchProfileData = async () => {
            try {

                user = getUser();
                userId = user['_id']; // assuming you stored it at login

                await getUserById(userId).then((response) => {
                    console.log(response);
                    if(response.data.success){
                        user = response.data.user;
                    }else{
                        console.log(response.data.message);
                    }
                }).catch(error => {
                    console.error(error);
                });

                await getProfileByUserId(userId).then((response) => {
                    console.log(response);
                    console.log(response);
                    if(response.data.success){
                        profile = response.data.profile;
                        profileExists = true;
                    }else{
                        console.log(response.data.message);
                    }
                }).catch(error => {
                    console.error(error);
                    profileExists = !(!!error.response
                        && !!error.response.data
                        && error.response.data.message.toLowerCase().includes('not'));
                });

                setFormData({
                    firstName: user.firstName,
                    lastName: user.lastName,
                    email: user.email,
                    mobile: user.mobile,
                    bloodGroup: profile.bloodGroup || "",
                    age: profile.age || "",
                    nicNumber: profile.nicNumber || "",
                    gender: profile.gender || "",
                    dateOfBirth: profile.dateOfBirth ? profile.dateOfBirth.slice(0, 10) : "",
                    emergencyContact: profile.emergencyContact || "",
                    medicalConditions: profile.medicalConditions || "",
                    addressLine1: profile.addressLine1 || "",
                    addressLine2: profile.addressLine2 || "",
                    city: profile.city || "",
                    profilePictureUrl: profile.profilePictureUrl || ""
                });
            } catch (error) {
                console.error("Error fetching profile:", error);
            }
        };

        fetchProfileData();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            // Update UserModel fields
            const userJsonNew = {
                firstName: formData.firstName,
                lastName: formData.lastName,
                email: formData.email,
                mobile: formData.mobile
            }


            updateUser(userId, userJsonNew).then((response) => {
                console.log(response);
            }).catch(error => {
                console.error(error);
            });

            const profileJsonNew = {
                bloodGroup: formData.bloodGroup,
                age: formData.age,
                nicNumber: formData.nicNumber,
                gender: formData.gender,
                dateOfBirth: formData.dateOfBirth,
                emergencyContact: formData.emergencyContact,
                medicalConditions: formData.medicalConditions,
                addressLine1: formData.addressLine1,
                addressLine2: formData.addressLine2,
                city: formData.city,
                profilePictureUrl: '',
                userId: userId
            }
            console.log(profileJsonNew);

            if(profileExists){
                console.log("profile exists. updating");
                await updateProfile(userId, profileJsonNew).then((response) => {
                    console.log(response);
                }).catch(error => {
                    console.error(error);
                });
            }else{
                console.log("pofile not exists. creating new one");
                await createProfile(profileJsonNew).then((response) => {
                    console.log(response);
                }).catch(error => {
                    console.error(error);
                });
            }



            alert("Profile updated successfully!");
        } catch (error) {
            console.error("Error updating profile:", error);
            alert("Failed to update profile.");
        }
    };

    return (
        <div className="profile-page-container">
            <div className="sidebar">
                <p>Account</p>
                <ul>
                    <li id="profile-li" onClick={() => navigate('/profile')}>👩🏻‍💻 Profile</li>
                    <li onClick={() => navigate('/documents')}>📄 Documents</li>
                    <li onClick={() => navigate('/medical-reports')}>💉 Medical Reports</li>
                    <li onClick={() => navigate('/bank-payments')}>🏦 Bank Payments</li>
                </ul>
            </div>
            <div className="profile-container">
                <h2 id="title">Edit Profile</h2>
                <form onSubmit={handleSubmit} className="profile-form">
                    <label>First Name:</label>
                    <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} required />

                    <label>Last Name:</label>
                    <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} required />

                    <label>Email:</label>
                    <input type="email" name="email" value={formData.email} readOnly />

                    <label>Mobile:</label>
                    <input type="text" name="mobile" value={formData.mobile} />

                    <label>Blood Group:</label>
                    <input type="text" name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} />

                    <label>Age:</label>
                    <input type="number" name="age" value={formData.age} onChange={handleChange} />

                    <label>NIC Number:</label>
                    <input type="text" name="nicNumber" value={formData.nicNumber} onChange={handleChange} />

                    <label>Gender:</label>
                    <select name="gender" value={formData.gender} onChange={handleChange}>
                        <option value="">Select</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>

                    <label>Date of Birth:</label>
                    <input type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleChange} />

                    <label>Emergency Contact:</label>
                    <input type="text" name="emergencyContact" value={formData.emergencyContact} onChange={handleChange} />

                    <label>Medical Conditions:</label>
                    <textarea name="medicalConditions" value={formData.medicalConditions} onChange={handleChange} />

                    <label>Address Line 1:</label>
                    <input type="text" name="addressLine1" value={formData.addressLine1} onChange={handleChange} />

                    <label>Address Line 2:</label>
                    <input type="text" name="addressLine2" value={formData.addressLine2} onChange={handleChange} />

                    <label>City:</label>
                    <input type="text" name="city" value={formData.city} onChange={handleChange} />

                    {/*<label>Profile Picture URL:</label>*/}
                    {/*<input type="text" name="profilePictureUrl" value={formData.profilePictureUrl} onChange={handleChange} />*/}

                    <br/>
                    <button type="submit">Save Changes</button>
                </form>
            </div>
        </div>
    );
};

export default Profile;

