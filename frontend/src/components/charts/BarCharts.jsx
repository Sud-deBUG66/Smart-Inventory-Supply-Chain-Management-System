import React from "react";
import "./charts.css";
import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useTheme } from "@mui/material";

function BarCharts({
  title,
  data,
  grid,
  xAxisKey = "month",
  dataKey = "sales",
  secondDataKey,
}) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <div className={`chart ${theme.palette.mode}`}>
      <h3 className="chartTitle">{title}</h3>

      <ResponsiveContainer width="100%" height={300}>
        <RechartsBarChart data={data}>
          <XAxis dataKey={xAxisKey} stroke={isDark ? "#94A3B8" : "#64748B"} />

          <YAxis
            yAxisId="sales"
            stroke={isDark ? "#94A3B8" : "#64748B"}
            tickFormatter={(value) => `₹${value / 1000}k`}
          />

          {secondDataKey && (
            <YAxis
              yAxisId="orders"
              orientation="right"
              allowDecimals={false}
              stroke="#10B981"
            />
          )}

          {grid && (
            <CartesianGrid
              stroke={isDark ? "#334155" : "#E2E8F0"}
              strokeDasharray="5 5"
            />
          )}

          <Tooltip
            contentStyle={{
              backgroundColor: isDark ? "#151F32" : "#FFFFFF",
              border: `1px solid ${isDark ? "#293B55" : "#E2E8F0"}`,
              borderRadius: "8px",
              color: theme.palette.text.primary,
            }}
            formatter={(value, name) =>
              name === "Orders"
                ? [value, "Orders"]
                : [`₹${Number(value).toLocaleString("en-IN")}`, "Sales Revenue"]
            }
          />

          <Legend />

          <Bar
            yAxisId="sales"
            dataKey={dataKey}
            name="Sales Revenue"
            fill="#3B82F6"
            radius={[5, 5, 0, 0]}
          />

          {secondDataKey && (
            <Bar
              yAxisId="orders"
              dataKey={secondDataKey}
              name="Orders"
              fill="#EF4444"
              radius={[5, 5, 0, 0]}
            />
          )}
        </RechartsBarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default BarCharts;
