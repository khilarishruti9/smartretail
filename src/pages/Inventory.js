import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Inventory.css";

function Inventory() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/products");

      if (Array.isArray(res.data)) {
        setProducts(res.data);
      } else if (res.data.products) {
        setProducts(res.data.products);
      } else {
        setProducts([]);
      }
    } catch (error) {
      console.log("Inventory Error:", error);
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

  return (
    <div className="inventory-page">

      {/* TOP HEADER */}
      <div className="inventory-top">
        <h1>Product Inventory</h1>

        <div className="stock-overview">
          Stock Overview
        </div>
      </div>

      {/* TABLE */}
      <div className="inventory-table-box">

        <table className="inventory-table">

          <thead>
            <tr>
              <th>Product Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Stock Status</th>
            </tr>
          </thead>

          <tbody>

            {products.map((product, index) => {

              const quantity = getQuantity(product);

              const inStock = quantity > 0;

              return (
                <tr key={product.id || index}>

                  <td className="product-name">
                    {product.product_name || "N/A"}
                  </td>

                  <td>
                    {product.category || "N/A"}
                  </td>

                  <td>
                    ₹{Number(product.price || 0).toLocaleString("en-IN")}
                  </td>

                  <td className="quantity">
                    {quantity}
                  </td>

                  <td className="status-column">

                    {inStock ? (
                      <span className="stock-status in-stock">
                        <span className="status-dot"></span>
                        In Stock
                      </span>
                    ) : (
                      <span className="stock-status out-stock">
                        <span className="status-dot"></span>
                        Out of Stock
                      </span>
                    )}

                  </td>

                </tr>
              );
            })}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Inventory;