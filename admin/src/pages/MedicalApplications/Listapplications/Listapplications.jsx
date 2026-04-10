import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Listapplication.css";

const ListApplication = ({url}) => {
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
      setError("There was an error fetching the applications.");
      setLoading(false);
    }
  };

  return (
    <div className="application-container">
      <h2>All Applications</h2>
      {loading && <p className="loading-text">Loading...</p>}
      {error && <p className="error-message">{error}</p>}
      {!loading && !error && (
        <table>
          <thead>
            <tr>
              <th>Full Name</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((app) => (
              <tr key={app._id}>
                <td>{app.fullName}</td>
                <td>{app.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ListApplication;
