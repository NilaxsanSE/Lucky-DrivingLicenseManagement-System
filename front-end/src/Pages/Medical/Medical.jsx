import React, {useEffect, useState} from "react";
import "./Medical.css";
import {getUser} from "../../services/SessionService.js";
import {
  createMedicalApplication,
  getMyPersonalDocuments,
  getProfileByUserId,
  getUserById,
  getVehicleTypes
} from "../../services/ApiService.js";
import {useNavigate} from "react-router-dom";
import Swal from 'sweetalert2';
import swal from "sweetalert2";

const categories = [
  "Photo",
  "NIC Front",
  "NIC Back",
  "Passport Front",
  "Passport Back",
  "Birth Certificate Front",
  "Birth Certificate Back"
];


const Medical = () => {
  const userID = getUser()?._id;
  const [userData, setUserData] = useState(null);
  const [vehicleTypes, setVehicleTypes] = useState([]);
  const [userProfile, setUserProfile] = useState(null);
  const [personalDocuments, setPersonalDocuments] = useState(null);
  const [groupedDocuments, setGroupedDocuments] = useState({});
  const [selectedDocuments, setSelectedDocuments] = useState({});


  const [formData, setFormData] = useState({
    firstname: '',
    lastName: '',
    address: '',
    age: '',
    date: '',
  });

  const navigate = useNavigate();

  useEffect(() => {
    if (userID) {
      console.log(userID);


      Promise.all([
        getUserById(userID),
        getProfileByUserId(userID)
      ])
          .then(([userResponse, profileResponse]) => {
            console.log(userResponse, profileResponse);
            const user = userResponse.data.user;
            const profile = profileResponse.data.profile;
            setUserData(user);
            setUserProfile(profile);
            console.log("Both requests completed. Doing the next task...");
            let json = {
              firstname: user.firstName,
                  lastName: user.lastName,
                address: profile.addressLine1 + ', ' + profile.addressLine2 + ', ' + profile.city,
                age: profile.age,
                date: '',
            }
            setFormData(json);
          })
          .catch(err => {
            console.error(err);
            console.error("err",err);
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



  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if (name === "age") { // Modified: Age validation
      const age = parseInt(value, 10);
      if (age < 17 || age > 45) return; // Restrict age between 18 and 45
    }

    setFormData({
      ...formData,
      [name]: value,
    });
  };


  const isWeekend = (date) => { // Modified: Disable weekends
    const day = new Date(date).getDay();
    return day === 0 || day === 6; // Sunday (0) & Saturday (6)
  };

  const getMinMaxDates = () => { // Modified: Set min & max date to 3 days range
    const today = new Date();
    const maxDate = new Date();
    maxDate.setDate(today.getDate() + 3);

    return {
      min: today.toISOString().split("T")[0],
      max: maxDate.toISOString().split("T")[0],
    };
  };

  const { min, max } = getMinMaxDates();

  const handleDocumentSelect = (category, documentId) => {
    console.log(documentId);
    setSelectedDocuments(prev => ({
      ...prev,
      [category]: documentId
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Form Data:', formData);

    console.log(selectedDocuments);
    console.log(selectedDocuments['Photo']);

    console.log(!selectedDocuments["Birth Certificate Back"]);
    console.log(!selectedDocuments["Birth Certificate Back"]);
    console.log(!selectedDocuments["Birth Certificate Back"]);

    for (let category of categories) {

      console.log(category, !selectedDocuments[category]);



      if (['NIC Front', 'NIC Back', 'Passport Front', 'Passport Back'].includes(category)) {

        console.log("IF");


        const nicValidation = !!selectedDocuments['NIC Front'] && !!selectedDocuments['NIC Back'];
        const passwordValidation = !!selectedDocuments['Passport Front'] && !!selectedDocuments['Passport Back'];

        if (!(nicValidation || passwordValidation)) {
          Swal.fire({
            icon: 'warning',
            title: 'Missing NIC / Passport',
            text: "You should upload front and backsides of either nic or possportd",
          });
        }

      } else {
        console.log("Else");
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
      documentTypeIds[category] = selectedDocuments[category];
    });

    // Final payload
    const payload = {
      userId: userID,
      profileId: userProfile._id,
      date:formData['date']
    };

    payload['photoId'] = documentTypeIds["Photo"];
    payload['birthCertificateBackId'] = documentTypeIds["Birth Certificate Back"];
    payload['birthCertificateFrontId'] = documentTypeIds["Birth Certificate Front"];
    payload['nicBackId'] = documentTypeIds["NIC Back"];
    payload['nicFrontId'] = documentTypeIds["NIC Front"];
    payload['passportBackId'] = documentTypeIds["Passport Back"];
    payload['passportFrontId'] = documentTypeIds["Passport Front"];

    console.log(payload);


    await createMedicalApplication(payload).then(response => {
      if (response.status === 201) {
        Swal.fire({
          icon: 'success',
          title: 'Application Submitted Successfully!',
          text: 'Application successfully saved'
        }).then(navigate("/"));
      }
    }).catch(err => {
      console.error(err);
      swal.fire({
        icon: 'error',
        title: 'An error in creating application.',
        text: 'An error occured'
      })
    });

  };

  return (
    
    <div className="medical-form-container">

      <h3 className="Medical-page-heading">MEDICAL APPLICATION FORM</h3>

      <p className="Medical-page-para">To apply, please fill out the form below. Only individuals aged 17 to 45 are eligible to submit an application for obtaining a medical certificate. Bookings must be made within three days, and weekend bookings are not allowed as the Motor Traffic Department remains closed.

<br />Applicants above 45 years must physically visit the driving school for a medical check-up, including tests such as blood sugar levels. Online booking is available; however, if there is a possibility of failing the medical examination, a physical check is required.</p>
      <form onSubmit={handleSubmit} className="medical-form">

        <div className="form-group">
          <label>First Name</label>
          <input readOnly={true} disabled={true} type="text" name="firstname" value={formData.firstname} onChange={handleInputChange} required />
        </div>

        <div className="form-group">
          <label>Last Name</label>
          <input readOnly={true} disabled={true} type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} required />
        </div>

        <div className="form-group">
          <label>Address</label>
          <input readOnly={true} disabled={true} type="text" name="address" value={formData.address} onChange={handleInputChange} required />
        </div>

        <div className="form-group">
          <label>Age</label> {/* Modified: Age validation */}
          <input readOnly={true} disabled={true} type="number" name="age" value={formData.age} onChange={handleInputChange} required min="18" max="45" />
        </div>

        <div className="form-group">
          <label>Date </label> {/* Modified: Date validation */}
          <input type="date" name="date" value={formData.date} onChange={handleInputChange} required min={min} max={max} 
            onInput={(e) => {
              if (isWeekend(e.target.value)) {
                alert("Weekends are not allowed!");
                e.target.value = "";
              }
            }}
          />
        </div>

        {Object.entries(groupedDocuments).map(([category, docs]) => {

          return (
              <div className="form-group" key={category}>
                <label>{category}:</label>
                <select
                    className="file-input"
                    value={docs.length > 0 ? docs[0]._id : ""}
                    onChange={(e) => handleDocumentSelect(category, e.target.value)}
                >
                  {docs.length > 0 ? selectedDocuments[category] = docs[0]._id : '' }
                  {docs.length === 0 ? (
                      <option value="">No documents available</option>
                  ) : (
                      docs.map((doc, index) => (
                          <option key={doc._id} value={doc._id}>
                            {doc.name} ({new Date(doc.uploadedDate).toLocaleDateString()})
                          </option>
                      ))
                  )}
                </select>
              </div>
          );

        })}


        <div className="submit-container">
          <button type="submit" className="submit-button">Submit</button>
        </div>
      </form>

      <p className="last-para">After submission, your documents will be reviewed. Upon confirmation, you will receive a notification via email or SMS regarding your appointment time. On the scheduled date, you must arrive at least 10 minutes early, collect a token, and proceed with the medical examination.</p>
    </div>

  );
};

export default Medical;
