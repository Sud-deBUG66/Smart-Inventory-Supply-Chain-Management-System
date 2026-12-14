import React from "react";
import "./widgets.css";
import { useTheme } from "@mui/material";
import {
  WarningAmberOutlined,
  CheckCircleOutlined,
  ErrorOutlined,
} from "@mui/icons-material";
import { stockData } from "../../dummyData";

function WidgetLg() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const lowStockProducts = stockData
    .filter((product) => product.quantity <= product.minStock)
    .sort((a, b) => a.quantity - b.quantity);

  return (
    <div className={`widgetLg ${isDark ? "dark" : "light"}`}>
      <div className="widgetHeader">
        <div>
          <h3 className="widgetTitle">Low Stock Alerts</h3>
          <p className="widgetSubtitle">
            Products that need restocking
          </p>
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
                const isOutOfStock = product.quantity === 0;

                return (
                  <tr key={product.id}>
                    <td>
                      <div className="widgetProductName">
                        <span className="widgetProductIcon">
                          <WarningAmberOutlined />
                        </span>
                        <span>{product.name}</span>
                      </div>
                    </td>

                    <td>{product.sku}</td>

                    <td>
                      <strong>{product.quantity}</strong>
                    </td>

                    <td>{product.minStock}</td>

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
