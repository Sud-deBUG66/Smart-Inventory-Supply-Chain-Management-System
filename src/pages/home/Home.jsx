import React from "react";
import "./home.css";
import FeaturedInfo from "../../components/featuredinfo/Featuredinfo";
import Charts from "../../components/charts/Charts";
import PieCharts from "../../components/charts/PieCharts";
import BarCharts from "../../components/charts/BarCharts";
import WidgetSm from "../../components/widgets/WidgetSm";
import WidgetLg from "../../components/widgets/WidgetLg";
import { stockByCategoryData, userData, monthlySalesData } from "../../dummyData";


function Home() {
  return (
    <div className="home">
      <div className="homeHeader">
        <div>
          <h2>Welcome back, Admin! 👋</h2>
          <p>Here's what's happening with your inventory today.</p>
        </div>

        <div className="homeDate">December 14, 2026</div>
      </div>

      {/* Statistics Cards */}
      <FeaturedInfo />

      {/* Charts Section */}
      <div className="homeCharts">
        <div className="homeMainChart">
          <Charts title="Stock Overview" data={userData} grid />
        </div>

        <div className="homePieChart">
          <PieCharts title="Stock by Category" data={stockByCategoryData} />
        </div>
      </div>

      <div className="homeBarChart">
        <BarCharts
          title="Monthly Stock Movement"
          data={monthlySalesData}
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
