import React, { useEffect, useState } from "react";
import "./widgets.css";
import { useTheme } from "@mui/material";
import API from "../../api/axios";
import {
  WarningAmberOutlined,
  CheckCircleOutlined,
  ErrorOutlined,
} from "@mui/icons-material";

function WidgetLg() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const [lowStockProducts, setLowStockProducts] = useState([]);

  useEffect(() => {
    const fetchLowStockProducts = async () => {
      try {
        const response = await API.get("/stocks/low-stock", {
          params: {
            business_id: 1,
          },
        });

        setLowStockProducts(response.data.data || []);
      } catch (error) {
        console.error("Fetch Low Stock Products Error:", error);
      }
    };

    fetchLowStockProducts();
  }, []);

  return (
    <div className={`widgetLg ${isDark ? "dark" : "light"}`}>
      <div className="widgetHeader">
        <div>
          <h3 className="widgetTitle">Low Stock Alerts</h3>
          <p className="widgetSubtitle">Products that need restocking</p>
        </div>

        <div className="widgetAlertCount">
          <WarningAmberOutlined />
          <span>{lowStockProducts.length} Alerts</span>
        </div>
      </div>

      <div className="widgetTableWrapper">
        <table className="widgetTable">
          <thead>
            <tr>
              <th>Product</th>
              <th>SKU</th>
              <th>Available</th>
              <th>Minimum</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {lowStockProducts.length > 0 ? (
              lowStockProducts.map((product) => {
                const isOutOfStock = Number(product.quantity) === 0;

                return (
                  <tr key={product.product_id}>
                    <td>
                      <div className="widgetProductName">
                        <span className="widgetProductIcon">
                          <WarningAmberOutlined />
                        </span>
                        <span>{product.product_name}</span>
                      </div>
                    </td>

                    <td>{product.sku}</td>

                    <td>
                      <strong>{product.quantity}</strong>
                    </td>

                    <td>{product.min_stock_level}</td>

                    <td>
                      <span
                        className={`stockStatus ${
                          isOutOfStock ? "outOfStock" : "lowStock"
                        }`}
                      >
                        {isOutOfStock ? "Out of Stock" : "Low Stock"}
                      </span>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="5" className="widgetEmpty">
                  <CheckCircleOutlined />
                  All products have sufficient stock.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="widgetFooter">
        <span>
          <ErrorOutlined />
          Restock products to avoid shortages.
        </span>
      </div>
    </div>
  );
}

export default WidgetLg;
