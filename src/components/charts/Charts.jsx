import React from "react";
import "./charts.css";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Charts({title,data,grid}) {

  return (
    <div className="chart">
      <h3 className="chartTitle">{title}</h3>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis dataKey="month" />
          <YAxis />

          <Line
            type="monotone"
            dataKey="sales"
            stroke="red"
          />

          <Line
            type="monotone"
            dataKey="revenue"
            stroke="blue"
          />
          <Tooltip />
        {grid &&  <CartesianGrid stroke="#e0dfdf" strokeDasharray="5 5" />}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default Charts;
