import React from "react";
import "./sidebar.css";
import {
  Dashboard,
  Settings,
  PermIdentity,
  Storefront,
  Category,
  MultipleStop,
  Wysiwyg,
  ShoppingCart,
  ReceiptLong,
  AirportShuttle,
  ShowChart,
} from "@mui/icons-material";
import { Link } from "react-router-dom";
import { useTheme } from "@mui/material";

function Sidebar() {
  const theme = useTheme();

  return (
    <div
      className="sidebar"
      style={{
        backgroundColor: theme.palette.background.paper,
        color: theme.palette.text.primary,
        "--sidebar-hover":
          theme.palette.mode === "dark"
            ? "rgba(255,255,255,0.08)"
            : "rgba(0,0,0,0.06)",
      }}
    >
      <div className="sidebarWrapper">
        <div className="sidebarMenu">
          <h3 className="sidebarTitle">MAIN</h3>
          <ul className="sidebarList">
            <Link to="/" className="link">
              <li className="sidebarListItem active">
                <Dashboard className="sidebarIcon" />
                Dashboard
              </li>
            </Link>
          </ul>
        </div>

        <div className="sidebarMenu">
          <h3 className="sidebarTitle">INVENTORY MANAGEMENT</h3>
          <ul className="sidebarList">
            <Link to="/products" className="link">
              <li className="sidebarListItem">
                <Storefront className="sidebarIcon" />
                Products
              </li>
            </Link>
            <Link to="/categories" className="link">
              <li className="sidebarListItem">
                <Category className="sidebarIcon" />
                Categories
              </li>
            </Link>
            <Link to="/stock" className="link">
              <li className="sidebarListItem">
                <Wysiwyg className="sidebarIcon" />
                Stock Management
              </li>
            </Link>
            <Link to="/stockMovement" className="link">
              <li className="sidebarListItem">
                <MultipleStop className="sidebarIcon" />
                Stock Movements
              </li>
            </Link>
          </ul>
        </div>

        <div className="sidebarMenu">
          <h3 className="sidebarTitle">BUSINESS MANAGEMENT</h3>
          <ul className="sidebarList">
            <Link to="/purchaseOrders" className="link">
              <li className="sidebarListItem">
                <ShoppingCart className="sidebarIcon" />
                Purchase Orders
              </li>
            </Link>
            <Link to="/salesOrders" className="link">
              <li className="sidebarListItem">
                <ReceiptLong className="sidebarIcon" />
                Sales & Orders
              </li>
            </Link>
            <Link to="/categories" className="link">
              <li className="sidebarListItem">
                <AirportShuttle className="sidebarIcon" />
                Suppliers
              </li>
            </Link>
          </ul>
        </div>

        <div className="sidebarMenu">
          <h3 className="sidebarTitle">ANALYTICS</h3>
          <ul className="sidebarList">
            <Link to="/categories" className="link">
              <li className="sidebarListItem">
                <ShowChart className="sidebarIcon" />
                Reports & Analytics
              </li>
            </Link>
          </ul>
        </div>

        <div className="sidebarMenu">
          <h3 className="sidebarTitle">ADMINISTRATION</h3>
          <ul className="sidebarList">
            <Link to="/users" className="link">
              <li className="sidebarListItem">
                <PermIdentity className="sidebarIcon" />
                Users
              </li>
            </Link>
            <Link to="/categories" className="link">
              <li className="sidebarListItem">
                <Settings className="sidebarIcon" />
                Settings
              </li>
            </Link>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
