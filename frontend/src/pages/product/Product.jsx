
import React, { useEffect, useState } from "react";
import "./product.css";
import Chart from "../../components/charts/Charts";
import { userData } from "../../dummyData";
import { useTheme } from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../api/axios";

function Product() {
  const theme = useTheme();
  const { id, productId } = useParams();
  const navigate = useNavigate();

  const currentProductId = id || productId;

  const [product, setProduct] = useState({
    product_name: "",
    sku: "",
    barcode: "",
    description: "",
    category_id: 1,
    purchase_price: "",
    selling_price: "",
    unit: "piece"
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Fetch product details
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get(
          `/products/${currentProductId}`,
          {
            params: {
              business_id: 1
            }
          }
        );

        setProduct(response.data.product);

      } catch (err) {
        console.error("Fetch Product Error:", err);

        setError(
          err.response?.data?.message ||
          "Failed to fetch product details."
        );
      } finally {
        setLoading(false);
      }
    };

    if (currentProductId) {
      fetchProduct();
    } else {
      setError("Product ID is missing.");
      setLoading(false);
    }
  }, [currentProductId]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setProduct((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // Update product
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      await API.put(`/products/${currentProductId}`, {
        business_id: 1,
        category_id: Number(product.category_id),
        product_name: product.product_name,
        sku: product.sku,
        barcode: product.barcode,
        description: product.description,
        purchase_price: Number(product.purchase_price),
        selling_price: Number(product.selling_price),
        unit: product.unit
      });

      alert("Product updated successfully!");

      navigate("/products");

    } catch (err) {
      console.error("Update Product Error:", err);

      setError(
        err.response?.data?.message ||
        "Failed to update product."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="product">Loading product details...</div>;
  }

  if (error && !product.product_name) {
    return (
      <div className="product">
        <h2>{error}</h2>
        <button onClick={() => navigate("/products")}>
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className={`product ${theme.palette.mode}`}>

      <div className="productTitleContainer">
        <h1 className="productTitle">Edit Product</h1>
      </div>

      <div className="productTop">

        <div className="productTopLeft">
          <Chart
            data={userData}
            dataKey="Sales"
            title="Sales Performance"
          />
        </div>

        <div className="productTopRight">

          <div className="productInfoTop">
            <span className="productName">
              {product.product_name}
            </span>
          </div>

          <div className="productInfoBottom">

            <div className="productInfoItem">
              <span className="productInfoKey">ID:</span>
              <span className="productInfoValue">
                {product.product_id}
              </span>
            </div>

            <div className="productInfoItem">
              <span className="productInfoKey">SKU:</span>
              <span className="productInfoValue">
                {product.sku}
              </span>
            </div>

            <div className="productInfoItem">
              <span className="productInfoKey">Category:</span>
              <span className="productInfoValue">
                {product.category_name}
              </span>
            </div>

            <div className="productInfoItem">
              <span className="productInfoKey">Active:</span>
              <span className="productInfoValue">
                {product.is_active ? "Yes" : "No"}
              </span>
            </div>

          </div>
        </div>
      </div>

      <div className="productBottom">

        <form className="productForm" onSubmit={handleUpdate}>

          <div className="productFormLeft">

            <label>Product Name</label>
            <input
              type="text"
              name="product_name"
              value={product.product_name || ""}
              onChange={handleChange}
              required
            />

            <label>SKU</label>
            <input
              type="text"
              name="sku"
              value={product.sku || ""}
              onChange={handleChange}
              required
            />

            <label>Barcode</label>
            <input
              type="text"
              name="barcode"
              value={product.barcode || ""}
              onChange={handleChange}
            />

            <label>Description</label>
            <input
              type="text"
              name="description"
              value={product.description || ""}
              onChange={handleChange}
            />

            <label>Category ID</label>
            <input
              type="number"
              name="category_id"
              min="1"
              value={product.category_id || ""}
              onChange={handleChange}
              required
            />

            <label>Purchase Price</label>
            <input
              type="number"
              name="purchase_price"
              min="0"
              step="0.01"
              value={product.purchase_price ?? ""}
              onChange={handleChange}
              required
            />

            <label>Selling Price</label>
            <input
              type="number"
              name="selling_price"
              min="0"
              step="0.01"
              value={product.selling_price ?? ""}
              onChange={handleChange}
              required
            />

            <label>Unit</label>
            <select
              name="unit"
              value={product.unit || "piece"}
              onChange={handleChange}
            >
              <option value="piece">Piece</option>
              <option value="kg">Kg</option>
              <option value="liter">Liter</option>
              <option value="box">Box</option>
              <option value="bag">Bag</option>
            </select>

          </div>

          <div className="productFormRight">

            {error && (
              <p style={{ color: theme.palette.error.main }}>
                {error}
              </p>
            )}

            <button
              className="productButton"
              type="submit"
              disabled={saving}
            >
              {saving ? "Updating..." : "Update Product"}
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}

export default Product;
