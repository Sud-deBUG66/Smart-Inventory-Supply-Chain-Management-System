import React, { useState } from "react";
import "./newProduct.css";
import { useTheme } from "@mui/material";
import API from "../../api/axios";
import { useNavigate } from "react-router-dom";

function NewProduct() {
  const theme = useTheme();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    product_name: "",
    sku: "",
    barcode: "",
    description: "",
    category_id: 1,
    purchase_price: "",
    selling_price: "",
    unit: "piece",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      await API.post("/products", {
        ...formData,
        business_id: 1,
        category_id: Number(formData.category_id),
        purchase_price: Number(formData.purchase_price),
        selling_price: Number(formData.selling_price),
      });

      alert("Product created successfully!");

      navigate("/products");
    } catch (err) {
      console.error("Create Product Error:", err);

      setError(err.response?.data?.message || "Failed to create product.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`newProduct ${theme.palette.mode}`}>
      <h1 className="addProductTitle">New Product</h1>

      <form className="addProductForm" onSubmit={handleSubmit}>
        <div className="addProductItem">
          <label>Product Name</label>
          <input
            type="text"
            name="product_name"
            placeholder="Basmati Rice"
            value={formData.product_name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="addProductItem">
          <label>SKU</label>
          <input
            type="text"
            name="sku"
            placeholder="RICE-001"
            value={formData.sku}
            onChange={handleChange}
            required
          />
        </div>

        <div className="addProductItem">
          <label>Barcode</label>
          <input
            type="text"
            name="barcode"
            placeholder="8901234567890"
            value={formData.barcode}
            onChange={handleChange}
          />
        </div>

        <div className="addProductItem">
          <label>Description</label>
          <input
            type="text"
            name="description"
            placeholder="Product description"
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <div className="addProductItem">
          <label>Category ID</label>
          <select
            name="category_id"
            value={formData.category_id}
            onChange={handleChange}
          >
            <option value={1}>Groceries (ID: 1)</option>
          </select>
        </div>

        <div className="addProductItem">
          <label>Purchase Price</label>
          <input
            type="number"
            name="purchase_price"
            placeholder="350"
            min="0"
            step="0.01"
            value={formData.purchase_price}
            onChange={handleChange}
            required
          />
        </div>

        <div className="addProductItem">
          <label>Selling Price</label>
          <input
            type="number"
            name="selling_price"
            placeholder="450"
            min="0"
            step="0.01"
            value={formData.selling_price}
            onChange={handleChange}
            required
          />
        </div>

        <div className="addProductItem">
          <label>Unit</label>
          <select name="unit" value={formData.unit} onChange={handleChange}>
            <option value="piece">Piece</option>
            <option value="kg">Kg</option>
            <option value="liter">Liter</option>
            <option value="box">Box</option>
            <option value="bag">Bag</option>
          </select>
        </div>

        {error && <p style={{ color: theme.palette.error.main }}>{error}</p>}

        <button className="addProductButton" type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Product"}
        </button>
      </form>
    </div>
  );
}

export default NewProduct;
