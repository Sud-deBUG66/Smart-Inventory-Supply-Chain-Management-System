import React, { useState, useEffect } from "react";
import "./stockMovement.css";
import { useTheme } from "@mui/material";
import API from "../../api/axios";
import {
  Search,
  TrendingUp,
  TrendingDown,
  SwapVert,
} from "@mui/icons-material";

function StockMovements() {
  const theme = useTheme();

  const [movements, setMovements] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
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
          sku: item.sku,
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
        console.error("Fetch Movements Error:", error);
        alert(
          error.response?.data?.message || "Failed to fetch stock movements."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMovements();
  }, []);

  const filteredMovements = movements.filter((item) => {
    const matchesSearch =
      item.product.toLowerCase().includes(search.toLowerCase()) ||
      item.sku.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" || item.type === filter;

    return matchesSearch && matchesFilter;
  });

  const stockIn = movements
    .filter((item) => item.type === "Stock In")
    .reduce((total, item) => total + item.quantity, 0);

  const stockOut = movements
    .filter((item) => item.type === "Stock Out")
    .reduce((total, item) => total + item.quantity, 0);

  return (
    <div className={`stockMovements ${theme.palette.mode}`}>
      <div className="stockMovementsHeader">
        <div>
          <h1>Stock Movements</h1>
          <p>Track all inventory stock transactions</p>
        </div>
      </div>

      <div className="movementStats">
        <div className="movementStatCard">
          <div className="movementStatIcon in">
            <TrendingUp />
          </div>
          <div>
            <span>Total Stock In</span>
            <h2>{stockIn}</h2>
          </div>
        </div>

        <div className="movementStatCard">
          <div className="movementStatIcon out">
            <TrendingDown />
          </div>
          <div>
            <span>Total Stock Out</span>
            <h2>{stockOut}</h2>
          </div>
        </div>

        <div className="movementStatCard">
          <div className="movementStatIcon total">
            <SwapVert />
          </div>
          <div>
            <span>Total Movements</span>
            <h2>{movements.length}</h2>
          </div>
        </div>
      </div>

      <div className="movementTableContainer">
        <div className="movementTableHeader">
          <h2>Movement History</h2>

          <div className="movementFilters">
            <div className="movementSearch">
              <Search />
              <input
                type="text"
                placeholder="Search product or SKU..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="All">All Movements</option>
              <option value="Stock In">Stock In</option>
              <option value="Stock Out">Stock Out</option>
            </select>
          </div>
        </div>

        <div className="movementTableWrapper">
          <table className="movementTable">
            <thead>
              <tr>
                <th>Product</th>
                <th>SKU</th>
                <th>Movement Type</th>
                <th>Quantity</th>
                <th>Reason</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="noMovements">
                    Loading movements...
                  </td>
                </tr>
              ) : filteredMovements.length > 0 ? (
                filteredMovements.map((item) => (
                  <tr key={item.id}>
                    <td className="movementProduct">{item.product}</td>
                    <td>{item.sku}</td>
                    <td>
                      <span
                        className={`movementBadge ${
                          item.type === "Stock In" ? "in" : "out"
                        }`}
                      >
                        {item.type}
                      </span>
                    </td>
                    <td
                      className={
                        item.type === "Stock In" ? "quantityIn" : "quantityOut"
                      }
                    >
                      {item.type === "Stock In" ? "+" : "-"}
                      {item.quantity}
                    </td>
                    <td>{item.reason}</td>
                    <td>{item.date}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="noMovements">
                    No stock movements found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default StockMovements;
