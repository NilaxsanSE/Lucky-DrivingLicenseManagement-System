import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Sendmail.css";

const SendEmail = ({url}) => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await axios.get("/api/medical/list");
      setApplications(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching applications:", error);
      setError("Failed to fetch applications.");
      setLoading(false);
    }
  };

  const sendEmail = async (id, email, bookingDate) => {
    try {
      const response = await axios.post("/api/medical/send-mail", { id, email, bookingDate });
      if (response.data.message) {
        alert("Email sent successfully with booking time!");
      } else {
        alert("Error sending email. Please try again.");
      }
    } catch (error) {
      console.error("Error sending email:", error);
      alert("Error sending email.");
    }
  };

  return (
    <div className="admin-container">
      <h2>Send Email Notification</h2>
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      <table>
        <thead>
          <tr>
            <th>Full Name</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((app) => (
            <tr key={app._id}>
              <td>{app.fullName}</td>
              <td>{app.status}</td>
              <td>
                <button onClick={() => sendEmail(app._id, app.email, "2025-04-01")}>
                  Send Email
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SendEmail;
