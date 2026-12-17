import React, { useState, useEffect } from "react";
import "./stock.css";
import { useTheme } from "@mui/material";
import {
  Add,
  Remove,
  Search,
  Inventory2Outlined,
  WarningAmberOutlined,
  ErrorOutlineOutlined,
  Close,
} from "@mui/icons-material";
import API from "../../api/axios";

function Stock() {
  const theme = useTheme();

  const [products, setProducts] = useState([]);
  const [movements, setMovements] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState("");
  const [quantity, setQuantity] = useState("");
  const [movementType, setMovementType] = useState("in");
  const [reason, setReason] = useState("Purchase");
  const [showModal, setShowModal] = useState(false);

  const fetchStocks = async () => {
    try {
      const response = await API.get("/stocks", {
        params: {
          business_id: 1,
        },
      });

      const formattedProducts = response.data.stocks.map((product) => ({
        id: Number(product.product_id),
        name: product.product_name,
        sku: product.sku,
        category: product.category_name || "—",
        quantity: Number(product.quantity),
        minStock: Number(product.min_stock_level),
      }));

      setProducts(formattedProducts);
    } catch (error) {
      console.error("Fetch Stock Error:", error);
      alert(error.response?.data?.message || "Failed to fetch stock data.");
    } finally {
      setLoading(false);
    }
  };

  const fetchMovements = async () => {
    try {
      const response = await API.get("/stocks/movements", {
        params: {
          business_id: 1,
        },
      });

      const formattedMovements = response.data.movements.map((item) => ({
        id: item.movement_id,
        product: item.product_name,
        type: item.movement_type === "IN" ? "Stock In" : "Stock Out",
        quantity: Number(item.quantity),
        reason: item.notes || "—",
        date: new Date(item.created_at).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      }));

      setMovements(formattedMovements);
    } catch (error) {
      console.error("Fetch Stock Movements Error:", error);
      alert(
        error.response?.data?.message || "Failed to fetch stock movements."
      );
    }
  };

  useEffect(() => {
    fetchStocks();
    fetchMovements();
  }, []);

  const totalItems = products.reduce((sum, p) => sum + p.quantity, 0);
  const lowStock = products.filter(
    (p) => p.quantity > 0 && p.quantity <= p.minStock
  ).length;
  const outOfStock = products.filter((p) => p.quantity === 0).length;

  const getStatus = (product) => {
    if (product.quantity === 0) return "Out of Stock";
    if (product.quantity <= product.minStock) return "Low Stock";
    return "In Stock";
  };

  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.sku} ${product.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const openModal = (type, productId = "") => {
    setMovementType(type);
    setSelectedProduct(productId ? String(productId) : "");
    setQuantity("");
    setReason(type === "in" ? "Purchase" : "Sale");
    setShowModal(true);
  };

  const handleStockUpdate = async (e) => {
    e.preventDefault();

    const amount = Number(quantity);

    const product = products.find((p) => p.id === Number(selectedProduct));

    if (!product || !Number.isInteger(amount) || amount <= 0) {
      alert("Please select a product and enter a valid quantity.");
      return;
    }

    if (movementType === "out" && amount > product.quantity) {
      alert("Insufficient stock available.");
      return;
    }

    try {
      const response = await API.post("/stocks/update", {
        business_id: 1,
        product_id: product.id,
        movement_type: movementType === "in" ? "IN" : "OUT",
        quantity: amount,
        notes: reason,
      });

      const newMovement = {
        id: Date.now(),
        product: product.name,
        type: movementType === "in" ? "Stock In" : "Stock Out",
        quantity: amount,
        date: new Date().toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
        reason,
      };

      setMovements((prev) => [newMovement, ...prev]);

      await fetchStocks();

      setShowModal(false);
      setQuantity("");
      setSelectedProduct("");

      alert(response.data.message);
    } catch (error) {
      console.error("Stock Update Error:", error);

      alert(error.response?.data?.message || "Failed to update stock.");
    }
  };

  return (
    <div className={`stock ${theme.palette.mode}`}>
      <div className="stockHeader">
        <div>
          <h1 className="stockTitle">Stock Management</h1>
          <p className="stockSubtitle">
            Monitor and manage your inventory stock levels
          </p>
        </div>

        <div className="stockHeaderButtons">
          <button className="stockInButton" onClick={() => openModal("in")}>
            <Add /> Stock In
          </button>

          <button className="stockOutButton" onClick={() => openModal("out")}>
            <Remove /> Stock Out
          </button>
        </div>
      </div>

      <div className="stockOverview">
        <div className="stockCard">
          <div className="stockCardIcon blue">
            <Inventory2Outlined />
          </div>
          <div>
            <span>Total Stock</span>
            <h2>{totalItems}</h2>
            <small>Units available</small>
          </div>
        </div>

        <div className="stockCard">
          <div className="stockCardIcon orange">
            <WarningAmberOutlined />
          </div>
          <div>
            <span>Low Stock</span>
            <h2>{lowStock}</h2>
            <small>Products need attention</small>
          </div>
        </div>

        <div className="stockCard">
          <div className="stockCardIcon red">
            <ErrorOutlineOutlined />
          </div>
          <div>
            <span>Out of Stock</span>
            <h2>{outOfStock}</h2>
            <small>Products unavailable</small>
          </div>
        </div>
      </div>

      <div className="stockTableCard">
        <div className="stockTableHeader">
          <h3>Current Stock</h3>

          <div className="stockSearch">
            <Search />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="stockTableWrapper">
          <table className="stockTable">
            <thead>
              <tr>
                <th>Product</th>
                <th>SKU</th>
                <th>Category</th>
                <th>Quantity</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="stockEmpty">
                    Loading stock data...
                  </td>
                </tr>
              ) : filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <tr key={product.id}>
                    <td className="stockProductName">{product.name}</td>
                    <td>{product.sku}</td>
                    <td>{product.category}</td>
                    <td>{product.quantity}</td>
                    <td>
                      <span
                        className={`stockStatus ${
                          getStatus(product) === "In Stock"
                            ? "inStock"
                            : getStatus(product) === "Low Stock"
                            ? "lowStock"
                            : "outStock"
                        }`}
                      >
                        {getStatus(product)}
                      </span>
                    </td>
                    <td>
                      <div className="stockActions">
                        <button
                          className="stockActionIn"
                          title="Add stock"
                          onClick={() => openModal("in", product.id)}
                        >
                          <Add />
                        </button>
                        <button
                          className="stockActionOut"
                          title="Remove stock"
                          disabled={product.quantity === 0}
                          onClick={() => openModal("out", product.id)}
                        >
                          <Remove />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="stockEmpty">
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="stockTableCard stockMovementCard">
        <div className="stockTableHeader">
          <h3>Recent Stock Movements</h3>
        </div>

        <div className="stockTableWrapper">
          <table className="stockTable">
            <thead>
              <tr>
                <th>Product</th>
                <th>Movement</th>
                <th>Quantity</th>
                <th>Reason</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {movements.map((movement) => (
                <tr key={movement.id}>
                  <td className="stockProductName">{movement.product}</td>
                  <td>
                    <span
                      className={`movementBadge ${
                        movement.type === "Stock In"
                          ? "movementIn"
                          : "movementOut"
                      }`}
                    >
                      {movement.type}
                    </span>
                  </td>
                  <td>{movement.quantity}</td>
                  <td>{movement.reason || "—"}</td>
                  <td>{movement.date}</td>
                </tr>
              ))}

              {movements.length === 0 && (
                <tr>
                  <td colSpan="5" className="stockEmpty">
                    No stock movements yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="stockModalOverlay">
          <div className="stockModal">
            <div className="stockModalHeader">
              <h3>{movementType === "in" ? "Add Stock" : "Remove Stock"}</h3>
              <button
                type="button"
                className="stockModalClose"
                onClick={() => setShowModal(false)}
              >
                <Close />
              </button>
            </div>

            <form onSubmit={handleStockUpdate}>
              <div className="stockModalItem">
                <label>Select Product</label>
                <select
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  required
                >
                  <option value="">Choose product</option>
                  {products.map((product) => (
                    <option
                      key={product.id}
                      value={product.id}
                      disabled={
                        movementType === "out" && product.quantity === 0
                      }
                    >
                      {product.name} (Available: {product.quantity})
                    </option>
                  ))}
                </select>
              </div>

              <div className="stockModalItem">
                <label>Quantity</label>
                <input
                  type="number"
                  min="1"
                  step="1"
                  placeholder="Enter quantity"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  required
                />
              </div>

              <div className="stockModalItem">
                <label>Reason</label>
                <select
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                >
                  {movementType === "in" ? (
                    <>
                      <option value="Purchase">Purchase</option>
                      <option value="Customer Return">Customer Return</option>
                      <option value="Stock Correction">Stock Correction</option>
                      <option value="Other">Other</option>
                    </>
                  ) : (
                    <>
                      <option value="Sale">Sale</option>
                      <option value="Damaged">Damaged</option>
                      <option value="Expired">Expired</option>
                      <option value="Stock Correction">Stock Correction</option>
                      <option value="Other">Other</option>
                    </>
                  )}
                </select>
              </div>

              <button
                type="submit"
                className={
                  movementType === "in"
                    ? "stockModalSubmit stockModalSubmitIn"
                    : "stockModalSubmit stockModalSubmitOut"
                }
              >
                {movementType === "in" ? "Add Stock" : "Remove Stock"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Stock;
