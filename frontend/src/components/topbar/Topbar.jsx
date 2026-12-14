import React, { useContext, useState } from "react";
import "./topbar.css";
import {
  NotificationsNone,
  Language,
  DarkModeOutlined,
  LightModeOutlined,
  PersonOutlined,
  SettingsOutlined,
  Logout,
  Login,
  PersonAdd,
  CheckCircleOutlined,
  DeleteOutlined,
} from "@mui/icons-material";
import {
  IconButton,
  useTheme,
  Menu,
  MenuItem,
  Divider,
  Badge,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { ColorModeContext } from "../../theme/theme";
import { useNavigate } from "react-router-dom";


function Topbar() {
  const theme = useTheme();
  const colorMode = useContext(ColorModeContext);
  const navigate = useNavigate();

  const [profileAnchor, setProfileAnchor] = useState(null);
  const [notificationAnchor, setNotificationAnchor] = useState(null);
  const [languageAnchor, setLanguageAnchor] = useState(null);

  const [language, setLanguage] = useState("English");

  const [notifications, setNotifications] = useState([
    { id: 1, text: "Low stock alert: Laptop", read: false },
    { id: 2, text: "New purchase order received", read: false },
  ]);

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const handleNavigation = (path) => {
    setProfileAnchor(null);
    navigate(path);
  };

  const handleMarkRead = (id) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) =>
      prev.map((notification) => ({ ...notification, read: true }))
    );
  };

  const handleClearNotifications = () => {
    setNotifications([]);
  };

  const handleLanguageChange = (selectedLanguage) => {
    setLanguage(selectedLanguage);
    setLanguageAnchor(null);
  };

  return (
    <div
      className="topbar"
      style={{
        backgroundColor: theme.palette.background.paper,
        color: theme.palette.text.primary,
      }}
    >
      <div className="topbarWrapper">
        <div className="topLeft">
          <span className="logo">Smart Inventory</span>
        </div>

        <div className="topRight">
          <IconButton onClick={colorMode.toggleColorMode} color="inherit">
            {theme.palette.mode === "dark" ? (
              <LightModeOutlined />
            ) : (
              <DarkModeOutlined />
            )}
          </IconButton>

          <IconButton
            color="inherit"
            onClick={(e) => setNotificationAnchor(e.currentTarget)}
          >
            <Badge badgeContent={unreadCount} color="error">
              <NotificationsNone />
            </Badge>
          </IconButton>

          <Menu
            anchorEl={notificationAnchor}
            open={Boolean(notificationAnchor)}
            onClose={() => setNotificationAnchor(null)}
          >
            <div className="menuHeading">
              <strong>Notifications</strong>
              <span>{unreadCount} unread</span>
            </div>

            {notifications.length === 0 ? (
              <MenuItem disabled>No notifications</MenuItem>
            ) : (
              notifications.map((notification) => (
                <MenuItem
                  key={notification.id}
                  onClick={() => handleMarkRead(notification.id)}
                >
                  <ListItemText
                    primary={notification.text}
                    secondary={notification.read ? "Read" : "Unread"}
                  />
                  {!notification.read && (
                    <CheckCircleOutlined fontSize="small" />
                  )}
                </MenuItem>
              ))
            )}

            <Divider />

            <MenuItem onClick={handleMarkAllRead}>
              <ListItemIcon>
                <CheckCircleOutlined fontSize="small" />
              </ListItemIcon>
              Mark all as read
            </MenuItem>

            <MenuItem onClick={handleClearNotifications}>
              <ListItemIcon>
                <DeleteOutlined fontSize="small" />
              </ListItemIcon>
              Clear all
            </MenuItem>
          </Menu>

          <IconButton
            color="inherit"
            onClick={(e) => setLanguageAnchor(e.currentTarget)}
          >
            <Language />
          </IconButton>

          <Menu
            anchorEl={languageAnchor}
            open={Boolean(languageAnchor)}
            onClose={() => setLanguageAnchor(null)}
          >
            <MenuItem disabled>Select Language</MenuItem>

            {["English", "Kannada", "Hindi"].map((item) => (
              <MenuItem
                key={item}
                selected={language === item}
                onClick={() => handleLanguageChange(item)}
              >
                {item} {language === item ? "✓" : ""}
              </MenuItem>
            ))}
          </Menu>

          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfWnyk9GWP3WrUuJrj7qvFUwMnbo9NGxVLyz6C4tsLeA&s=10"
            alt="Profile"
            className="topAvatar"
            onClick={(e) => setProfileAnchor(e.currentTarget)}
          />

          <Menu
            anchorEl={profileAnchor}
            open={Boolean(profileAnchor)}
            onClose={() => setProfileAnchor(null)}
          >
            <div className="menuHeading">
              <strong>My Account</strong>
              <span>Welcome to Smart Inventory</span>
            </div>

            <Divider />

            <MenuItem onClick={() => handleNavigation("/login")}>
              <ListItemIcon>
                <Login fontSize="small" />
              </ListItemIcon>
              Login
            </MenuItem>

            <MenuItem onClick={() => handleNavigation("/signup")}>
              <ListItemIcon>
                <PersonAdd fontSize="small" />
              </ListItemIcon>
              Sign Up
            </MenuItem>

            <MenuItem onClick={() => handleNavigation("/profile")}>
              <ListItemIcon>
                <PersonOutlined fontSize="small" />
              </ListItemIcon>
              My Profile
            </MenuItem>

            <MenuItem onClick={() => handleNavigation("/settings")}>
              <ListItemIcon>
                <SettingsOutlined fontSize="small" />
              </ListItemIcon>
              Settings
            </MenuItem>

            <Divider />

            <MenuItem onClick={() => handleNavigation("/login")}>
              <ListItemIcon>
                <Logout fontSize="small" />
              </ListItemIcon>
              Logout
            </MenuItem>
          </Menu>
        </div>
      </div>
    </div>
  );
}

export default Topbar;
