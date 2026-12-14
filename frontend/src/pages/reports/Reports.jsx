import React from "react";
import "./reports.css";
import { useTheme } from "@mui/material";
import {
  AttachMoney,
  ShoppingCartOutlined,
  Inventory2Outlined,
  WarningAmberOutlined,
  TrendingUp,
  TrendingDown,
} from "@mui/icons-material";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import {
  monthlySalesData,
  stockByCategoryData,
  topProductsData,
  recentSalesData,
  reportsStatsData,
} from "../../dummyData";

const categoryColors = ["#3B82F6", "#10B981", "#F59E0B", "#8B5CF6"];

const statIcons = [
  <AttachMoney key="revenue" />,
  <ShoppingCartOutlined key="orders" />,
  <Inventory2Outlined key="products" />,
  <WarningAmberOutlined key="stock" />,
];

function Reports() {
  const theme = useTheme();

  return (
    <div className={`reports ${theme.palette.mode}`}>
      <div className="reportsHeader">
        <div>
          <h1>Reports & Analytics</h1>
          <p>Track your business performance and inventory insights.</p>
        </div>

        <span className="reportPeriod">Year: 2026</span>
      </div>

      <div className="reportStats">
        {reportsStatsData.map((item, index) => (
          <div className="reportStatCard" key={item.title}>
            <div className="reportStatTop">
              <span>{item.title}</span>
              <div className="reportStatIcon">{statIcons[index]}</div>
            </div>

            <h2>{item.value}</h2>

            <div
              className={`reportChange ${
                item.positive ? "positive" : "negative"
              }`}
            >
              {item.positive ? <TrendingUp /> : <TrendingDown />}

              <span>{item.change}</span>
              <small> vs last month</small>
            </div>
          </div>
        ))}
      </div>

      <div className="reportCharts">
        <div className="reportCard salesChart">
          <div className="reportCardHeader">
            <div>
              <h3>Monthly Sales</h3>
              <p>Sales performance throughout the year</p>
            </div>

            <span className="chartBadge">2026</span>
          </div>

          <div className="chartContainer">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlySalesData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke={theme.palette.mode === "dark" ? "#293B55" : "#E2E8F0"}
                />

                <XAxis
                  dataKey="month"
                  tick={{
                    fill: theme.palette.text.secondary,
                    fontSize: 12,
                  }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  tick={{
                    fill: theme.palette.text.secondary,
                    fontSize: 12,
                  }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip
                  formatter={(value) => [
                    `₹${value.toLocaleString("en-IN")}`,
                    "Sales",
                  ]}
                  contentStyle={{
                    background: theme.palette.background.paper,
                    border: `1px solid ${theme.palette.divider}`,
                    borderRadius: "8px",
                  }}
                />

                <Bar
                  dataKey="sales"
                  fill="#3B82F6"
                  radius={[5, 5, 0, 0]}
                  barSize={25}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="reportCard categoryChart">
          <div className="reportCardHeader">
            <div>
              <h3>Stock by Category</h3>
              <p>Product distribution</p>
            </div>
          </div>

          <div className="pieChartContainer">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stockByCategoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="45%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={4}
                >
                  {stockByCategoryData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={categoryColors[index % categoryColors.length]}
                    />
                  ))}
                </Pie>

                <Tooltip formatter={(value) => [`${value}%`, "Share"]} />

                <Legend
                  verticalAlign="bottom"
                  height={40}
                  iconType="circle"
                  formatter={(value) => (
                    <span className="chartLegend">{value}</span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="reportTables">
        <div className="reportCard">
          <div className="reportCardHeader">
            <div>
              <h3>Top Selling Products</h3>
              <p>Products with the highest sales</p>
            </div>
          </div>

          <div className="reportTableWrapper">
            <table className="reportTable">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Sold</th>
                  <th>Revenue</th>
                </tr>
              </thead>

              <tbody>
                {topProductsData.map((product) => (
                  <tr key={product.id}>
                    <td className="reportProductName">{product.name}</td>

                    <td>{product.category}</td>
                    <td>{product.sold}</td>

                    <td>₹{product.revenue.toLocaleString("en-IN")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="reportCard">
          <div className="reportCardHeader">
            <div>
              <h3>Recent Sales</h3>
              <p>Latest customer orders</p>
            </div>
          </div>

          <div className="reportTableWrapper">
            <table className="reportTable">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {recentSalesData.map((sale) => (
                  <tr key={sale.id}>
                    <td>{sale.id}</td>

                    <td className="reportProductName">{sale.customer}</td>

                    <td>₹{sale.amount.toLocaleString("en-IN")}</td>

                    <td>
                      <span
                        className={`saleStatus ${sale.status.toLowerCase()}`}
                      >
                        {sale.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reports;
