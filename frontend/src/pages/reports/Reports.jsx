import React, { useEffect, useState } from "react";
import "./reports.css";
import { useTheme } from "@mui/material";
import API from "../../api/axios";
import {
  AttachMoney,
  ShoppingCartOutlined,
  Inventory2Outlined,
  WarningAmberOutlined,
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

const categoryColors = ["#3B82F6", "#10B981", "#F59E0B", "#8B5CF6"];

const statIcons = [
  <AttachMoney key="revenue" />,
  <ShoppingCartOutlined key="orders" />,
  <Inventory2Outlined key="products" />,
  <WarningAmberOutlined key="stock" />,
];

function Reports() {
  const theme = useTheme();

  const [reportStats, setReportStats] = useState({
    total_revenue: 0,
    total_orders: 0,
    total_products: 0,
    low_stock: 0,
  });

  const [monthlySalesData, setMonthlySalesData] = useState([]);
  const [stockByCategoryData, setStockByCategoryData] = useState([]);
  const [recentSalesData, setRecentSalesData] = useState([]);
  const [topProductsData, setTopProductsData] = useState([]);

  useEffect(() => {
    const fetchRecentSales = async () => {
      try {
        const response = await API.get("/reports/recent-sales", {
          params: {
            business_id: 1,
          },
        });

        setRecentSalesData(response.data.recentSales);
      } catch (error) {
        console.error("Fetch Recent Sales Error:", error);
      }
    };

    fetchRecentSales();
  }, []);

  useEffect(() => {
    const fetchStockByCategory = async () => {
      try {
        const response = await API.get("/reports/stock-by-category", {
          params: {
            business_id: 1,
          },
        });

        setStockByCategoryData(
          response.data.stockByCategory.map((item) => ({
            ...item,
            quantity: Number(item.quantity),
          }))
        );
      } catch (error) {
        console.error("Fetch Stock By Category Error:", error);
      }
    };

    fetchStockByCategory();
  }, []);

  useEffect(() => {
    const fetchMonthlySales = async () => {
      try {
        const response = await API.get("/reports/monthly-sales", {
          params: {
            business_id: 1,
            year: 2026,
          },
        });

        setMonthlySalesData(response.data.monthlySales);
      } catch (error) {
        console.error("Fetch Monthly Sales Error:", error);
      }
    };

    fetchMonthlySales();
  }, []);

  useEffect(() => {
    const fetchReportStats = async () => {
      try {
        const response = await API.get("/reports/stats", {
          params: { business_id: 1 },
        });

        setReportStats(response.data.stats);
      } catch (error) {
        console.error("Fetch Report Stats Error:", error);
      }
    };

    fetchReportStats();
  }, []);

  const reportsStatsData = [
    {
      title: "Total Revenue",
      value: `₹${Number(reportStats.total_revenue).toLocaleString("en-IN")}`,
    },
    {
      title: "Total Orders",
      value: Number(reportStats.total_orders).toLocaleString("en-IN"),
    },
    {
      title: "Total Products",
      value: Number(reportStats.total_products).toLocaleString("en-IN"),
    },
    {
      title: "Low Stock Products",
      value: Number(reportStats.low_stock).toLocaleString("en-IN"),
    },
  ];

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
                  dataKey="quantity"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label
                >
                  {stockByCategoryData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={categoryColors[index % categoryColors.length]}
                    />
                  ))}
                </Pie>

                <Tooltip formatter={(value) => [`${value} units`, "Stock"]} />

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
                  <tr key={sale.sales_order_id}>
                    <td>{sale.order_number}</td>

                    <td className="reportProductName">{sale.customer_name}</td>

                    <td>
                      ₹{Number(sale.total_amount).toLocaleString("en-IN")}
                    </td>

                    <td>
                      <span
                        className={`saleStatus ${(
                          sale.status || "pending"
                        ).toLowerCase()}`}
                      >
                        {sale.status || "Pending"}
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
