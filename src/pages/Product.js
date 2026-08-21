import React from "react";
import { useNavigate } from "react-router-dom";
import "../Product.css";

function Product() {
  const navigate = useNavigate();

  return (
    <div className="product-page">
      <h1>Product Management</h1>

      <div className="product-cards">
        <div className="product-card">
          <h2>Add Product</h2>
          <p>Add new products to your inventory.</p>
          <button onClick={() => navigate("/add-product")}>
            Add Product
          </button>
        </div>

        <div className="product-card">
          <h2>View Products</h2>
          <p>View, search, edit and delete products.</p>
          <button onClick={() => navigate("/view-products")}>
            View Products
          </button>
        </div>
      </div>
    </div>
  );
}

export default Product;