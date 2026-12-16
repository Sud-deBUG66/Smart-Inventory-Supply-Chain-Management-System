
import React, { useEffect, useState } from "react";
import "./widgets.css";
import { useTheme } from "@mui/material";
import API from "../../api/axios";
import {
  ArrowDownward,
  ArrowUpward,
  HistoryOutlined,
} from "@mui/icons-material";

function WidgetSm() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const [recentMovements, setRecentMovements] = useState([]);

  useEffect(() => {
    const fetchRecentMovements = async () => {
      try {
        const response = await API.get("/stocks/movements", {
          params: {
            business_id: 1,
          },
        });

        setRecentMovements(
          (response.data.movements || []).slice(0, 5)
        );
      } catch (error) {
        console.error("Fetch Recent Stock Movements Error:", error);
      }
    };

    fetchRecentMovements();
  }, []);

  return (
    <div className={`widgetSm ${isDark ? "dark" : "light"}`}>
      <div className="widgetHeader">
        <div>
          <h3 className="widgetTitle">Recent Activity</h3>
          <p className="widgetSubtitle">
            Latest stock movements
          </p>
        </div>

        <HistoryOutlined className="widgetHeaderIcon" />
      </div>

      <div className="recentActivityList">
        {recentMovements.length > 0 ? (
          recentMovements.map((movement) => {
            const isStockIn = movement.movement_type === "IN";

            return (
              <div className="activityItem" key={movement.movement_id}>
                <div
                  className={`activityIcon ${
                    isStockIn ? "stockInIcon" : "stockOutIcon"
                  }`}
                >
                  {isStockIn ? <ArrowDownward /> : <ArrowUpward />}
                </div>

                <div className="activityDetails">
                  <div className="activityTop">
                    <h4>{movement.product_name}</h4>

                    <span
                      className={`activityQuantity ${
                        isStockIn ? "quantityIn" : "quantityOut"
                      }`}
                    >
                      {isStockIn ? "+" : "-"}
                      {movement.quantity}
                    </span>
                  </div>

                  <p>{movement.notes || (isStockIn ? "Stock In" : "Stock Out")}</p>

                  <div className="activityBottom">
                    <span>{movement.sku}</span>
                    <span>
                      {new Date(movement.created_at).toLocaleDateString("en-IN")}
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <p className="widgetEmpty">
            No stock movements available.
          </p>
        )}
      </div>

      <div className="widgetFooter">
        <span>
          Showing the latest {recentMovements.length} movements
        </span>
      </div>
    </div>
  );
}

export default WidgetSm;
