import React, { useEffect, useState } from "react";
import "./home.css";
import API from "../../api/axios";
import FeaturedInfo from "../../components/featuredinfo/Featuredinfo";
import Charts from "../../components/charts/Charts";
import PieCharts from "../../components/charts/PieCharts";
import BarCharts from "../../components/charts/BarCharts";
import WidgetSm from "../../components/widgets/WidgetSm";
import WidgetLg from "../../components/widgets/WidgetLg";

function Home() {
  const [stockByCategoryData, setStockByCategoryData] = useState([]);
  const [monthlySalesData, setMonthlySalesData] = useState([]);
  const [userData, setUserData] = useState([]);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [categoryRes, monthlyRes, overviewRes] = await Promise.all([
          API.get("/reports/stock-by-category?business_id=1"),
          API.get("/reports/monthly-sales?business_id=1&year=2026"),
          API.get("/reports/monthly-sales-overview?business_id=1&year=2026"),
        ]);

        setStockByCategoryData(
          categoryRes.data.stockByCategory.map((item) => ({
            ...item,
            quantity: Number(item.quantity),
          }))
        );

        setMonthlySalesData(
          monthlyRes.data.monthlySales.map((item) => ({
            ...item,
            sales: Number(item.sales),
            orders: Number(item.orders),
          }))
        );

        setUserData(
          overviewRes.data.data.map((item) => ({
            ...item,
            sales: Number(item.sales),
            revenue: Number(item.revenue),
          }))
        );
      } catch (error) {
        console.error("Error fetching home dashboard data:", error);
      }
    };

    fetchHomeData();
  }, []);

  return (
    <div className="home">
      <div className="homeHeader">
        <div>
          <h2>Welcome back, Admin! 👋</h2>
          <p>Here's what's happening with your inventory today.</p>
        </div>

        <div className="homeDate">
          {new Date().toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </div>
      </div>

      {/* Statistics Cards */}
      <FeaturedInfo />

      {/* Charts Section */}
      <div className="homeCharts">
        <div className="homeMainChart">
          <Charts title="Monthly Sales & Revenue" data={userData} grid />
        </div>

        <div className="homePieChart">
          <PieCharts
            title="Stock by Category"
            data={stockByCategoryData}
            dataKey="quantity"
            nameKey="category"
          />
        </div>
      </div>

      <div className="homeBarChart">
        <BarCharts
          title="Monthly Sales & Orders"
          data={monthlySalesData}
          dataKey="sales"
          secondDataKey="orders"
          grid
        />
      </div>

      {/* Dashboard Widgets */}
      <div className="homeWidgets">
        <div className="homeWidgetLarge">
          <WidgetLg />
        </div>

        <div className="homeWidgetSmall">
          <WidgetSm />
        </div>
      </div>
    </div>
  );
}

export default Home;
