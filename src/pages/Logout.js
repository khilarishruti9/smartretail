import React from "react";
import { useNavigate } from "react-router-dom";
import "./Logout.css";

function Logout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  const handleCancel = () => {
    navigate("/dashboard");
  };

  return (
    <div className="logout-page">
      <div className="logout-card">

        <div className="logout-icon">
          🚪
        </div>

        <h1>Logout</h1>

        <p>
          Are you sure you want to logout from
          <strong> Smart Retail Management System?</strong>
        </p>

        <div className="logout-buttons">
          <button
            className="cancel-btn"
            onClick={handleCancel}
          >
            Cancel
          </button>

          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>

      </div>
    </div>
  );
}

export default Logout;