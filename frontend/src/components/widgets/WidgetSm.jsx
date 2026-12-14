import React from "react";
import "./widgets.css";
import { useTheme } from "@mui/material";
import {
  ArrowDownward,
  ArrowUpward,
  HistoryOutlined,
} from "@mui/icons-material";
import { stockMovementsData } from "../../dummyData";

function WidgetSm() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const recentMovements = [...stockMovementsData].slice(0, 5);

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
            const isStockIn = movement.type === "Stock In";

            return (
              <div className="activityItem" key={movement.id}>
                <div
                  className={`activityIcon ${
                    isStockIn ? "stockInIcon" : "stockOutIcon"
                  }`}
                >
                  {isStockIn ? (
                    <ArrowDownward />
                  ) : (
                    <ArrowUpward />
                  )}
                </div>

                <div className="activityDetails">
                  <div className="activityTop">
                    <h4>{movement.product}</h4>

                    <span
                      className={`activityQuantity ${
                        isStockIn ? "quantityIn" : "quantityOut"
                      }`}
                    >
                      {isStockIn ? "+" : "-"}
                      {movement.quantity}
                    </span>
                  </div>

                  <p>{movement.reason}</p>

                  <div className="activityBottom">
                    <span>{movement.sku}</span>
                    <span>{movement.date}</span>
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
