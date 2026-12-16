import React, { useEffect, useState } from "react";
import "./featuredinfo.css";
import {
  Inventory2Outlined,
  AccountBalanceWalletOutlined,
  MoveToInboxOutlined,
  OutboxOutlined,
} from "@mui/icons-material";
import { useTheme } from "@mui/material";
import API from "../../api/axios";

function FeaturedInfo() {
  const theme = useTheme();

  const [stats, setStats] = useState({
    total_products: 0,
    total_stock_value: 0,
    stock_in: 0,
    stock_out: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await API.get("/reports/home-stats?business_id=1");
        setStats(response.data.data);
      } catch (error) {
        console.error("Error fetching dashboard statistics:", error);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      title: "Total Products",
      value: Number(stats.total_products).toLocaleString("en-IN"),
      icon: <Inventory2Outlined />,
      color: "blue",
    },
    {
      title: "Total Stock Value",
      value: `₹${Number(stats.total_stock_value).toLocaleString("en-IN")}`,
      icon: <AccountBalanceWalletOutlined />,
      color: "green",
    },
    {
      title: "Stock In (This Month)",
      value: Number(stats.stock_in).toLocaleString("en-IN"),
      icon: <MoveToInboxOutlined />,
      color: "purple",
    },
    {
      title: "Stock Out (This Month)",
      value: Number(stats.stock_out).toLocaleString("en-IN"),
      icon: <OutboxOutlined />,
      color: "orange",
    },
  ];

  return (
    <div className={`featured ${theme.palette.mode}`}>
      {statCards.map((item, index) => (
        <div className={`featuredItem ${theme.palette.mode}`} key={index}>
          <div className={`featuredIconBox ${item.color}`}>{item.icon}</div>

          <div className="featuredContent">
            <span className="featuredTitle">{item.title}</span>

            <div className="featuredMoneyContainer">
              <span className="featuredMoney">{item.value}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default FeaturedInfo;
