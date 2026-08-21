import React, { useEffect, useState } from "react";
import axios from "axios";
import "../Dashboard.css";

function Dashboard() {
  const [dashboardData, setDashboardData] = useState({
    totalProducts: 480,
    totalOrders: 250,
    totalRevenue: 48,
    totalCustomers: 250,
  });

  const [products, setProducts] = useState([]);

  const fetchDashboard = async () => {
    try {
      const response = await axios.get("http://localhost:5000/dashboard");

      setDashboardData({
        totalProducts: response.data.totalProducts || 480,
        totalOrders: response.data.totalOrders || 250,
        totalRevenue: response.data.totalRevenue || 48,
        totalCustomers: response.data.totalCustomers || 250,
      });
    } catch (error) {
      console.log("Dashboard Error:", error);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await axios.get("http://localhost:5000/products");

      if (Array.isArray(response.data)) {
        setProducts(response.data);
      } else if (Array.isArray(response.data.products)) {
        setProducts(response.data.products);
      } else {
        setProducts([]);
      }
    } catch (error) {
      console.log("Products Error:", error);
    }
  };

  useEffect(() => {
    fetchDashboard();
    fetchProducts();
  }, []);

  const getImage = (product) => {
  const name = (
    product.product_name ||
    product.name ||
    ""
  ).toLowerCase().trim();

  if (name === "mobile") {
    return "/images/mobile.jpg";
  }

  if (name === "saree") {
    return "/images/saree.jpg";
  }

  if (name === "casual shoes") {
    return "/images/casual-shoes.jpg";
  }

  if (name === "sports shoes") {
    return "/images/sports-shoes.jpg";
  }

  return "/images/default-product.jpg";
};
  return (
    <div className="dashboard-page">

      {/* TOP HEADER */}
      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's what's happening with your store today.</p>
        </div>

        <div className="header-right">
          <button className="refresh-btn" onClick={fetchDashboard}>
            ↻ Refresh
          </button>

          <div className="admin-box">
            <div className="admin-icon">👤</div>
            <span>Admin</span>
            <span>⌄</span>
          </div>
        </div>
      </div>

      {/* WELCOME BANNER */}
      <div className="welcome-banner">
        <div>
          <h2>Welcome Back, Admin 👋</h2>
          <p>
            Manage your Smart Retail Management System efficiently.
          </p>
        </div>

        <div className="banner-icon">
          🛒
        </div>
      </div>

      {/* STAT CARDS */}
      <div className="stats-grid">

        <div className="stat-card">
          <div className="stat-icon blue">📦</div>
          <h3>Total Products</h3>
          <strong>{dashboardData.totalProducts}</strong>
          <span className="stat-text blue-text">Active Products</span>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">🛒</div>
          <h3>Total Orders</h3>
          <strong>{dashboardData.totalOrders}</strong>
          <span className="stat-text green-text">All Orders</span>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">₹</div>
          <h3>Revenue</h3>
          <strong>₹{dashboardData.totalRevenue}</strong>
          <span className="stat-text orange-text">Total Revenue</span>
        </div>

        <div className="stat-card">
          <div className="stat-icon purple">👥</div>
          <h3>Customers</h3>
          <strong>{dashboardData.totalCustomers}</strong>
          <span className="stat-text purple-text">
            Registered Customers
          </span>
        </div>

      </div>

      {/* LATEST PRODUCTS */}
      <div className="latest-header">
        <div>
          <h2>Latest Products</h2>
          <p>Recently added products</p>
        </div>

        <button className="view-btn">
          View All Products →
        </button>
      </div>

      <p className="product-count">
        {products.length} Products
      </p>

      <div className="products-grid">

        {products.slice(0, 3).map((product, index) => (
          <div className="product-card" key={product.id || index}>

            <div className="product-image-box">
  <img
  src={getImage(product)}
  alt={product.product_name || "Product"}
/>
</div>
            <div className="product-info">
              <h3>
                {product.product_name || product.name || "Product"}
              </h3>

              <p className="product-price">
                ₹{product.price || 0}
              </p>

              <span className="stock-badge">
                In Stock
              </span>
            </div>

          </div>
        ))}

      </div>

      {/* EMPTY PRODUCTS */}
      {products.length === 0 && (
        <div className="no-products">
          No products available
        </div>
      )}

      {/* FOOTER */}
      <footer className="dashboard-footer">
        © 2025 Smart Retail Management System. All rights reserved.
      </footer>

    </div>
  );
}

export default Dashboard;