import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import "../AddProduct.css";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    product_name: "",
    price: "",
    product_quantity: ""
  });

  useEffect(() => {
    axios
      .get("http://localhost:5000/products")
      .then((res) => {
        const data = res.data.find(
          (item) => item.user_id === Number(id)
        );

        if (data) {
          setProduct(data);
        }
      })
      .catch((err) => console.log(err));
  }, [id]);

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.put(
        `http://localhost:5000/products/${id}`,
        product
      );

      alert(res.data.message);
      navigate("/dashboard/viewproducts");
    } catch (err) {
      console.log(err);
      alert("Update Failed");
    }
  };

  return (
    <div className="add-container">
      <h2>Edit Product</h2>

      <form onSubmit={handleUpdate}>

        <input
          type="text"
          name="product_name"
          placeholder="Product Name"
          value={product.product_name}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={product.price}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="product_quantity"
          placeholder="Quantity"
          value={product.product_quantity}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Update Product
        </button>

      </form>
    </div>
  );
}

export default EditProduct;