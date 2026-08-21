import React, { useEffect, useState } from "react";
import axios from "axios";
import "../ViewProducts.css";
import { useNavigate } from "react-router-dom";

function ViewProducts() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  // Fetch Products
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = () => {
    axios
      .get("http://localhost:5000/products")
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.log("Fetch Products Error:", err);
      });
  };

  // Delete Product
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      const res = await axios.delete(
        `http://localhost:5000/products/${id}`
      );

      alert(res.data.message || "Product deleted successfully");

      fetchProducts();
    } catch (err) {
      console.log("Delete Error:", err);
      alert("Delete Failed");
    }
  };

  // Edit Product
  const handleEdit = (product) => {
    navigate(`/dashboard/editproduct/${product.user_id}`, {
      state: product,
    });
  };

  // View Product Details
  const handleViewDetails = (product) => {
  navigate(`/dashboard/productdetails/${product.user_id}`, {
    state: {
      product: product,
    },
  });
};
  // Search Filter
  const filteredProducts = products.filter((product) =>
    product.product_name
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="view-container">

      {/* Page Heading */}
      <h2>Manage Products</h2>

      {/* Search Box */}
      <input
        type="text"
        placeholder="Search Product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-box"
      />

      {/* Product Table */}
      <table className="product-table">

        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>

          {filteredProducts.length > 0 ? (

            filteredProducts.map((product) => (

              <tr key={product.user_id}>

                {/* Product Name */}
                <td>
                  {product.product_name}
                </td>

                {/* Product Price */}
                <td>
                  ₹{product.price}
                </td>

                {/* Product Quantity */}
                <td>
                  {product.product_quantity}
                </td>

                {/* Edit Button */}
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(product)}
                  >
                    Edit
                  </button>
                </td>

                {/* Delete Button */}
                <td>
                  <button
                    className="delete-btn"
                    onClick={() =>
                      handleDelete(product.user_id)
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>

            ))

          ) : (

            <tr>
              <td colSpan="6">
                No Products Found
              </td>
            </tr>

          )}

        </tbody>

      </table>

    </div>
  );
}

export default ViewProducts;