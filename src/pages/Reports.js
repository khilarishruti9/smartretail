import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Reports.css";

function Reports() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/products"
      );

      if (Array.isArray(response.data)) {
        setProducts(response.data);
      } else if (response.data.products) {
        setProducts(response.data.products);
      } else {
        setProducts([]);
      }
    } catch (error) {
      console.error("Error fetching reports:", error);
    } finally {
      setLoading(false);
    }
  };

  const getQuantity = (product) => {
    return Number(
      product.product_quantity ??
      product.quantity ??
      product.stock ??
      0
    );
  };

  const getPrice = (product) => {
    return Number(product.price || 0);
  };

  // Total products
  const totalProducts = products.length;

  // Total stock
  const totalStock = products.reduce(
    (total, product) => total + getQuantity(product),
    0
  );

  // Total inventory value
  const inventoryValue = products.reduce(
    (total, product) =>
      total + getQuantity(product) * getPrice(product),
    0
  );

  // Low stock
  const lowStockProducts = products.filter(
    (product) => {
      const quantity = getQuantity(product);
      return quantity > 0 && quantity <= 10;
    }
  );

  // Out of stock
  const outOfStockProducts = products.filter(
    (product) => getQuantity(product) === 0
  );

  // Category report
  const categoryData = {};

  products.forEach((product) => {
    const category = product.category || "General";

    if (!categoryData[category]) {
      categoryData[category] = {
        products: 0,
        quantity: 0,
        value: 0
      };
    }

    categoryData[category].products += 1;
    categoryData[category].quantity += getQuantity(product);
    categoryData[category].value +=
      getQuantity(product) * getPrice(product);
  });

  const categories = Object.keys(categoryData);

  if (loading) {
    return (
      <div className="reports-page">
        <div className="reports-loading">
          Loading Reports...
        </div>
      </div>
    );
  }

  return (
    <div className="reports-page">

      {/* Header */}
      <div className="reports-header">
        <div>
          <h1>Reports & Analytics</h1>
          <p>View your retail business performance</p>
        </div>

        <button
          className="report-refresh-btn"
          onClick={fetchProducts}
        >
          ↻ Refresh
        </button>
      </div>

      {/* Summary Cards */}
      <div className="report-cards">

        <div className="report-card">
          <div className="report-icon blue">
            📦
          </div>

          <div>
            <p>Total Products</p>
            <h2>{totalProducts}</h2>
          </div>
        </div>

        <div className="report-card">
          <div className="report-icon purple">
            📊
          </div>

          <div>
            <p>Total Stock</p>
            <h2>{totalStock}</h2>
          </div>
        </div>

        <div className="report-card">
          <div className="report-icon green">
            ₹
          </div>

          <div>
            <p>Inventory Value</p>
            <h2>
              ₹{inventoryValue.toLocaleString("en-IN")}
            </h2>
          </div>
        </div>

        <div className="report-card">
          <div className="report-icon orange">
            ⚠️
          </div>

          <div>
            <p>Low Stock</p>
            <h2>{lowStockProducts.length}</h2>
          </div>
        </div>

      </div>

      {/* Category Report */}
      <div className="report-section">

        <div className="section-title">
          <h2>Category Report</h2>
          <span>{categories.length} Categories</span>
        </div>

        <div className="category-table-wrapper">

          <table className="category-table">

            <thead>
              <tr>
                <th>#</th>
                <th>Category</th>
                <th>Products</th>
                <th>Total Quantity</th>
                <th>Inventory Value</th>
              </tr>
            </thead>

            <tbody>

              {categories.length === 0 ? (
                <tr>
                  <td colSpan="5" className="no-data">
                    No category data available
                  </td>
                </tr>
              ) : (
                categories.map((category, index) => (

                  <tr key={category}>

                    <td className="report-number">
                      #{index + 1}
                    </td>

                    <td className="category-name">
                      {category}
                    </td>

                    <td>
                      {categoryData[category].products}
                    </td>

                    <td>
                      {categoryData[category].quantity}
                    </td>

                    <td className="report-price">
                      ₹
                      {categoryData[
                        category
                      ].value.toLocaleString("en-IN")}
                    </td>

                  </tr>

                ))
              )}

            </tbody>

          </table>

        </div>
      </div>

      {/* Stock Analysis */}
      <div className="stock-section">

        <div className="stock-box">
          <div className="stock-box-header">
            <h2>Low Stock Products</h2>
            <span className="low-count">
              {lowStockProducts.length}
            </span>
          </div>

          {lowStockProducts.length === 0 ? (
            <p className="success-message">
              ✓ All products have sufficient stock
            </p>
          ) : (
            <div className="stock-list">

              {lowStockProducts.map((product, index) => (
                <div
                  className="stock-item"
                  key={product.id || index}
                >
                  <div>
                    <strong>
                      {product.product_name ||
                        product.name ||
                        "Unknown Product"}
                    </strong>

                    <small>
                      {product.category || "General"}
                    </small>
                  </div>

                  <span className="quantity-warning">
                    {getQuantity(product)} left
                  </span>
                </div>
              ))}

            </div>
          )}
        </div>


        <div className="stock-box">

          <div className="stock-box-header">
            <h2>Stock Summary</h2>
          </div>

          <div className="summary-row">
            <span>In Stock</span>
            <strong>
              {products.filter(
                (p) => getQuantity(p) > 10
              ).length}
            </strong>
          </div>

          <div className="summary-row">
            <span>Low Stock</span>
            <strong className="orange-text">
              {lowStockProducts.length}
            </strong>
          </div>

          <div className="summary-row">
            <span>Out of Stock</span>
            <strong className="red-text">
              {outOfStockProducts.length}
            </strong>
          </div>

          <div className="summary-row total-row">
            <span>Total Products</span>
            <strong>{totalProducts}</strong>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Reports;