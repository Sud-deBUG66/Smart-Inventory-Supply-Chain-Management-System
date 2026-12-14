import React from "react";
import "./charts.css";
import {
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useTheme } from "@mui/material";

const COLORS = [
  "#3B82F6",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#8B5CF6",
  "#06B6D4",
];

function PieCharts({ title, data, dataKey = "value", nameKey = "name" }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <div className={`chart ${theme.palette.mode}`}>
      <h3 className="chartTitle">{title}</h3>

      <ResponsiveContainer width="100%" height={300}>
        <RechartsPieChart>
          <Pie
            data={data}
            dataKey={dataKey}
            nameKey={nameKey}
            cx="50%"
            cy="50%"
            outerRadius={100}
            paddingAngle={3}
            label
          >
            {data?.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip
            contentStyle={{
              backgroundColor: isDark ? "#151F32" : "#FFFFFF",
              border: `1px solid ${isDark ? "#293B55" : "#E2E8F0"}`,
              borderRadius: "8px",
              color: theme.palette.text.primary,
            }}
          />

          <Legend />
        </RechartsPieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default PieCharts;
