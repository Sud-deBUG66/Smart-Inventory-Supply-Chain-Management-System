import React from "react";
import "./charts.css";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useTheme } from "@mui/material";

function Charts({ title, data, grid }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <div className={`chart ${theme.palette.mode}`}>
      <h3 className="chartTitle">{title}</h3>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis dataKey="month" stroke={isDark ? "#94A3B8" : "#64748B"} />

          {/* Left axis - Revenue */}
          <YAxis
            yAxisId="revenue"
            orientation="left"
            stroke="#3B82F6"
            tickFormatter={(value) => `₹${value / 1000}k`}
          />

          {/* Right axis - Sales count */}
          <YAxis
            yAxisId="sales"
            orientation="right"
            stroke="#EF4444"
            allowDecimals={false}
          />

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
              name === "Revenue"
                ? [`₹${Number(value).toLocaleString("en-IN")}`, name]
                : [value, "Sales Count"]
            }
          />

          <Legend />

          <Line
            yAxisId="sales"
            type="monotone"
            dataKey="sales"
            name="Sales Count"
            stroke="#EF4444"
            strokeWidth={2}
            dot={{ r: 3 }}
          />

          <Line
            yAxisId="revenue"
            type="monotone"
            dataKey="revenue"
            name="Revenue"
            stroke="#3B82F6"
            strokeWidth={2}
            dot={{ r: 3 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default Charts;
