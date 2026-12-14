import React from "react";
import "./featuredinfo.css";
import {
  Inventory2Outlined,
  AccountBalanceWalletOutlined,
  MoveToInboxOutlined,
  OutboxOutlined,
  ArrowUpward,
  ArrowDownward,
} from "@mui/icons-material";
import { useTheme } from "@mui/material";

function FeaturedInfo() {
  const theme = useTheme();

  const stats = [
    {
      title: "Total Products",
      value: "1,254",
      percentage: "8.5%",
      positive: true,
      subtitle: "from last month",
      icon: <Inventory2Outlined />,
      color: "blue",
    },
    {
      title: "Total Stock Value",
      value: "₹24,56,800",
      percentage: "12.3%",
      positive: true,
      subtitle: "from last month",
      icon: <AccountBalanceWalletOutlined />,
      color: "green",
    },
    {
      title: "Stock In (This Month)",
      value: "3,560",
      percentage: "15.2%",
      positive: true,
      subtitle: "from last month",
      icon: <MoveToInboxOutlined />,
      color: "purple",
    },
    {
      title: "Stock Out (This Month)",
      value: "2,450",
      percentage: "5.6%",
      positive: false,
      subtitle: "from last month",
      icon: <OutboxOutlined />,
      color: "orange",
    },
  ];

  return (
    <div className={`featured ${theme.palette.mode}`}>
      {stats.map((item, index) => (
        <div className={`featuredItem ${theme.palette.mode}`} key={index}>
          <div className={`featuredIconBox ${item.color}`}>{item.icon}</div>

          <div className="featuredContent">
            <span className="featuredTitle">{item.title}</span>

            <div className="featuredMoneyContainer">
              <span className="featuredMoney">{item.value}</span>
            </div>

            <div className="featuredBottom">
              <span
                className={`featuredPercentage ${
                  item.positive ? "positive" : "negative"
                }`}
              >
                {item.positive ? <ArrowUpward /> : <ArrowDownward />}
                {item.percentage}
              </span>

              <span className="featuredSub">{item.subtitle}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default FeaturedInfo;
