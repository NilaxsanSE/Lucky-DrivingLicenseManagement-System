import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Approvecertificate.css";

const ApproveCertificates = ({url}) => {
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

  const approveCertificate = async (id) => {
    try {
      const response = await axios.post("/api/medical/approve", { id });
      if (response.data.updatedApplication) {
        alert("Certificate approved!");
        fetchApplications(); // Refresh the list
      } else {
        alert("Approval failed. Please try again.");
      }
    } catch (error) {
      console.error("Error approving certificate:", error);
      alert("Error approving certificate.");
    }
  };

  const deleteApplication = async (id) => {
    if (!window.confirm("Are you sure you want to delete this application?")) return;
    
    try {
      await axios.delete(`/api/medical/delete/${id}`);
      alert("Application deleted!");
      fetchApplications(); // Refresh the list
    } catch (error) {
      console.error("Error deleting application:", error);
      alert("Error deleting application.");
    }
  };

  return (
    <div className="admin-container">
      <h2>Approve Certificates</h2>
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      <table>
        <thead>
          <tr>
            <th>Full Name</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((app) => (
            <tr key={app._id}>
              <td>{app.fullName}</td>
              <td>{app.status}</td>
              <td>
                {app.status === "Pending" && (
                  <button onClick={() => approveCertificate(app._id)} className="approve-btn">
                    Approve
                  </button>
                )}
                <button onClick={() => deleteApplication(app._id)} className="delete-btn">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ApproveCertificates;
