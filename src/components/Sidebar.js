import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div className="sidebar">

      <div className="sidebar-logo">
        <h2>Smart Retail</h2>
        <p>Management System</p>
      </div>

      <nav className="sidebar-menu">

        <NavLink to="/dashboard">
          <span>🏠</span>
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/dashboard/addproduct">
          <span>➕</span>
          <span>Add Product</span>
        </NavLink>

        <NavLink to="/dashboard/viewproducts">
          <span>📦</span>
          <span>Products</span>
        </NavLink>
    <NavLink to="/dashboard/orders">
          <span>🛒</span>
          <span>Orders</span>
        </NavLink>

        <NavLink to="/dashboard/inventory">
          <span>📊</span>
          <span>Inventory</span>
        </NavLink>

        <NavLink to="/dashboard/reports">
          <span>📈</span>
          <span>Reports</span>
        </NavLink>

        {/* Logout */}
        <button
          type="button"
          className="logout-btn"
          onClick={handleLogout}
        >
          <span>🚪</span>
          <span>Logout</span>
        </button>

      </nav>

    </div>
  );
}

export default Sidebar;