import React, { useState } from "react";
import axios from "axios";
import "../AddProduct.css";

function AddProduct() {
  const [formData, setFormData] = useState({
    product_name: "",
    sku: "",
    price: "",
    category: "",
    product_quantity: "",
    minimum_stock: 10,
    supplier_name: "",
    description: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/addproduct",
        formData
      );

      setMessage("Product added successfully! ✓");

      setFormData({
        product_name: "",
        sku: "",
        price: "",
        category: "",
        product_quantity: "",
        minimum_stock: 10,
        supplier_name: "",
      });

    } catch (error) {
      console.error("Error adding product:", error);
      setMessage("Failed to add product.");
    }
  };

  return (
    <div className="add-product-page">

      <div className="product-form-card">

        <div className="form-header">
          <div className="form-icon">📦</div>

          <div>
            <h1>Add New Product</h1>
            <p>Enter product information below</p>
          </div>
        </div>

        {message && (
          <div className="success-message">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <div className="form-row">

            <div className="form-group">
              <label>Product Name</label>
              <input
                type="text"
                name="product_name"
                placeholder="Enter product name"
                value={formData.product_name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>SKU / Product ID</label>
              <input
                type="text"
                name="sku"
                placeholder="e.g. MOB-001"
                value={formData.sku}
                onChange={handleChange}
                required
              />
            </div>

          </div>


          <div className="form-row">

            <div className="form-group">
              <label>Price</label>

              <div className="input-with-symbol">
                <span>₹</span>

                <input
                  type="number"
                  name="price"
                  placeholder="Enter price"
                  value={formData.price}
                  onChange={handleChange}
                  min="0"
                  required
                />
              </div>
            </div>


            <div className="form-group">
              <label>Category</label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="">
                  Select Category
                </option>

                <option value="Electronics">
                  Electronics
                </option>

                <option value="Clothes">
                  Clothes
                </option>

                <option value="Shoes">
                  Shoes
                </option>

                <option value="Books">
                  Books
                </option>

                <option value="Accessories">
                  Accessories
                </option>

                <option value="General">
                  General
                </option>
              </select>

            </div>

          </div>


          <div className="form-row">

            <div className="form-group">
              <label>Stock Quantity</label>

              <input
                type="number"
                name="product_quantity"
                placeholder="Enter stock quantity"
                value={formData.product_quantity}
                onChange={handleChange}
                min="0"
                required
              />
            </div>


            <div className="form-group">
              <label>Minimum Stock Level</label>

              <input
                type="number"
                name="minimum_stock"
                placeholder="e.g. 10"
                value={formData.minimum_stock}
                onChange={handleChange}
                min="0"
                required
              />
            </div>

          </div>


          <div className="form-group full-width">
            <label>Supplier Name</label>

            <input
              type="text"
              name="supplier_name"
              placeholder="Enter supplier name"
              value={formData.supplier_name}
              onChange={handleChange}
            />
          </div>
          <div className="form-buttons">

            <button
              type="reset"
              className="cancel-btn"
              onClick={() =>
                setFormData({
                  product_name: "",
                  sku: "",
                  price: "",
                  category: "",
                  product_quantity: "",
                  minimum_stock: 10,
                  supplier_name: "",
                  description: "",
                })
              }
            >
              Cancel
            </button>

            <button
              type="submit"
              className="add-product-btn"
            >
              + Add Product
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AddProduct;