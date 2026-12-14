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
import { NavLink } from "react-router-dom";
import { useTheme } from "@mui/material";

function Sidebar() {
  const theme = useTheme();

  const getLinkClass = ({ isActive }) =>
    `sidebarListItem ${isActive ? "active" : ""}`;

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
        "--sidebar-active":
          theme.palette.mode === "dark" ? "#26364D" : "#EEEEEE",
      }}
    >
      <div className="sidebarWrapper">
        <div className="sidebarMenu">
          <h3 className="sidebarTitle">MAIN</h3>

          <ul className="sidebarList">
            <NavLink to="/" end className="link">
              {({ isActive }) => (
                <li className={getLinkClass({ isActive })}>
                  <Dashboard className="sidebarIcon" />
                  Dashboard
                </li>
              )}
            </NavLink>
          </ul>
        </div>

        <div className="sidebarMenu">
          <h3 className="sidebarTitle">INVENTORY MANAGEMENT</h3>

          <ul className="sidebarList">
            <NavLink to="/products" className="link">
              {({ isActive }) => (
                <li className={getLinkClass({ isActive })}>
                  <Storefront className="sidebarIcon" />
                  Products
                </li>
              )}
            </NavLink>

            <NavLink to="/categories" className="link">
              {({ isActive }) => (
                <li className={getLinkClass({ isActive })}>
                  <Category className="sidebarIcon" />
                  Categories
                </li>
              )}
            </NavLink>

            <NavLink to="/stock" className="link">
              {({ isActive }) => (
                <li className={getLinkClass({ isActive })}>
                  <Wysiwyg className="sidebarIcon" />
                  Stock Management
                </li>
              )}
            </NavLink>

            <NavLink to="/stockMovement" className="link">
              {({ isActive }) => (
                <li className={getLinkClass({ isActive })}>
                  <MultipleStop className="sidebarIcon" />
                  Stock Movements
                </li>
              )}
            </NavLink>
          </ul>
        </div>

        <div className="sidebarMenu">
          <h3 className="sidebarTitle">BUSINESS MANAGEMENT</h3>

          <ul className="sidebarList">
            <NavLink to="/purchaseOrders" className="link">
              {({ isActive }) => (
                <li className={getLinkClass({ isActive })}>
                  <ShoppingCart className="sidebarIcon" />
                  Purchase Orders
                </li>
              )}
            </NavLink>

            <NavLink to="/salesOrders" className="link">
              {({ isActive }) => (
                <li className={getLinkClass({ isActive })}>
                  <ReceiptLong className="sidebarIcon" />
                  Sales & Orders
                </li>
              )}
            </NavLink>

            <NavLink to="/suppliers" className="link">
              {({ isActive }) => (
                <li className={getLinkClass({ isActive })}>
                  <AirportShuttle className="sidebarIcon" />
                  Suppliers
                </li>
              )}
            </NavLink>
          </ul>
        </div>

        <div className="sidebarMenu">
          <h3 className="sidebarTitle">ANALYTICS</h3>

          <ul className="sidebarList">
            <NavLink to="/reports" className="link">
              {({ isActive }) => (
                <li className={getLinkClass({ isActive })}>
                  <ShowChart className="sidebarIcon" />
                  Reports & Analytics
                </li>
              )}
            </NavLink>
          </ul>
        </div>

        <div className="sidebarMenu">
          <h3 className="sidebarTitle">ADMINISTRATION</h3>

          <ul className="sidebarList">
            <NavLink to="/users" className="link">
              {({ isActive }) => (
                <li className={getLinkClass({ isActive })}>
                  <PermIdentity className="sidebarIcon" />
                  Users
                </li>
              )}
            </NavLink>

            <NavLink to="/settings" className="link">
              {({ isActive }) => (
                <li className={getLinkClass({ isActive })}>
                  <Settings className="sidebarIcon" />
                  Settings
                </li>
              )}
            </NavLink>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
