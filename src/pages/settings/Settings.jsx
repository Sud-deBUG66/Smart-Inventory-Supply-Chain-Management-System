import React, { useState } from "react";
import "./settings.css";
import { useTheme } from "@mui/material";
import {
  BusinessOutlined,
  PersonOutlined,
  NotificationsNoneOutlined,
  TuneOutlined,
  SaveOutlined,
  RestartAltOutlined,
} from "@mui/icons-material";
import { settingsData } from "../../dummyData";


function Settings() {
  const theme = useTheme();

  const [business, setBusiness] = useState(settingsData.business);
  const [account, setAccount] = useState(settingsData.account);
  const [preferences, setPreferences] = useState(settingsData.preferences);
  const [notifications, setNotifications] = useState(
    settingsData.notifications
  );

  const handleBusinessChange = (e) => {
    const { name, value } = e.target;
    setBusiness((prev) => ({ ...prev, [name]: value }));
  };

  const handleAccountChange = (e) => {
    const { name, value } = e.target;
    setAccount((prev) => ({ ...prev, [name]: value }));
  };

  const handlePreferenceChange = (e) => {
    const { name, value } = e.target;
    setPreferences((prev) => ({ ...prev, [name]: value }));
  };

  const handleNotificationChange = (e) => {
    const { name, checked } = e.target;
    setNotifications((prev) => ({ ...prev, [name]: checked }));
  };

  const handleSave = (e) => {
    e.preventDefault();

    console.log({
      business,
      account,
      preferences,
      notifications,
    });

    alert("Settings saved locally for this session.");
  };

  const handleReset = () => {
    setBusiness(settingsData.business);
    setAccount(settingsData.account);
    setPreferences(settingsData.preferences);
    setNotifications(settingsData.notifications);
  };

  return (
    <div className={`settings ${theme.palette.mode}`}>
      <div className="settingsHeader">
        <div>
          <h1>Settings</h1>
          <p>Manage your business, account and application preferences.</p>
        </div>

        <button className="resetSettingsBtn" onClick={handleReset}>
          <RestartAltOutlined />
          Reset
        </button>
      </div>

      <form onSubmit={handleSave}>
        <section className="settingsSection">
          <div className="settingsSectionHeader">
            <div className="settingsSectionIcon">
              <BusinessOutlined />
            </div>

            <div>
              <h3>Business Information</h3>
              <p>Manage your company details.</p>
            </div>
          </div>

          <div className="settingsFormGrid">
            <div className="settingsField">
              <label>Business Name</label>
              <input
                type="text"
                name="businessName"
                value={business.businessName}
                onChange={handleBusinessChange}
                required
              />
            </div>

            <div className="settingsField">
              <label>Business Email</label>
              <input
                type="email"
                name="email"
                value={business.email}
                onChange={handleBusinessChange}
                required
              />
            </div>

            <div className="settingsField">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={business.phone}
                onChange={handleBusinessChange}
              />
            </div>

            <div className="settingsField">
              <label>GST Number</label>
              <input
                type="text"
                name="taxNumber"
                value={business.taxNumber}
                onChange={handleBusinessChange}
              />
            </div>

            <div className="settingsField fullWidth">
              <label>Business Address</label>
              <textarea
                name="address"
                value={business.address}
                onChange={handleBusinessChange}
                rows="3"
              />
            </div>
          </div>
        </section>

        <section className="settingsSection">
          <div className="settingsSectionHeader">
            <div className="settingsSectionIcon">
              <PersonOutlined />
            </div>

            <div>
              <h3>Account Information</h3>
              <p>Manage your administrator profile.</p>
            </div>
          </div>

          <div className="settingsFormGrid">
            <div className="settingsField">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                value={account.fullName}
                onChange={handleAccountChange}
                required
              />
            </div>

            <div className="settingsField">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={account.email}
                onChange={handleAccountChange}
                required
              />
            </div>

            <div className="settingsField">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={account.phone}
                onChange={handleAccountChange}
              />
            </div>

            <div className="settingsField">
              <label>Role</label>
              <input type="text" value={account.role} disabled />
            </div>
          </div>
        </section>

        <section className="settingsSection">
          <div className="settingsSectionHeader">
            <div className="settingsSectionIcon">
              <TuneOutlined />
            </div>

            <div>
              <h3>Inventory Preferences</h3>
              <p>Configure your inventory management preferences.</p>
            </div>
          </div>

          <div className="settingsFormGrid">
            <div className="settingsField">
              <label>Currency</label>
              <select
                name="currency"
                value={preferences.currency}
                onChange={handlePreferenceChange}
              >
                <option value="INR">INR - Indian Rupee (₹)</option>
                <option value="USD">USD - US Dollar ($)</option>
                <option value="EUR">EUR - Euro (€)</option>
                <option value="GBP">GBP - British Pound (£)</option>
              </select>
            </div>

            <div className="settingsField">
              <label>Low Stock Threshold</label>
              <input
                type="number"
                name="lowStockThreshold"
                min="1"
                value={preferences.lowStockThreshold}
                onChange={handlePreferenceChange}
              />
            </div>

            <div className="settingsField">
              <label>Date Format</label>
              <select
                name="dateFormat"
                value={preferences.dateFormat}
                onChange={handlePreferenceChange}
              >
                <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                <option value="YYYY-MM-DD">YYYY-MM-DD</option>
              </select>
            </div>

            <div className="settingsField">
              <label>Language</label>
              <select
                name="language"
                value={preferences.language}
                onChange={handlePreferenceChange}
              >
                <option value="English">English</option>
                <option value="Kannada">Kannada</option>
                <option value="Hindi">Hindi</option>
              </select>
            </div>
          </div>
        </section>

        <section className="settingsSection">
          <div className="settingsSectionHeader">
            <div className="settingsSectionIcon">
              <NotificationsNoneOutlined />
            </div>

            <div>
              <h3>Notification Preferences</h3>
              <p>Choose which alerts you want to receive.</p>
            </div>
          </div>

          <div className="notificationList">
            <label className="notificationItem">
              <div>
                <strong>Low Stock Alerts</strong>
                <p>Notify when product quantity reaches the threshold.</p>
              </div>

              <input
                type="checkbox"
                name="lowStock"
                checked={notifications.lowStock}
                onChange={handleNotificationChange}
              />
            </label>

            <label className="notificationItem">
              <div>
                <strong>Out of Stock Alerts</strong>
                <p>Notify when a product becomes unavailable.</p>
              </div>

              <input
                type="checkbox"
                name="outOfStock"
                checked={notifications.outOfStock}
                onChange={handleNotificationChange}
              />
            </label>

            <label className="notificationItem">
              <div>
                <strong>New Order Notifications</strong>
                <p>Receive alerts when a new sales order is created.</p>
              </div>

              <input
                type="checkbox"
                name="newOrders"
                checked={notifications.newOrders}
                onChange={handleNotificationChange}
              />
            </label>

            <label className="notificationItem">
              <div>
                <strong>Purchase Order Updates</strong>
                <p>Receive updates about purchase orders.</p>
              </div>

              <input
                type="checkbox"
                name="purchaseOrders"
                checked={notifications.purchaseOrders}
                onChange={handleNotificationChange}
              />
            </label>

            <label className="notificationItem">
              <div>
                <strong>Expiry Alerts</strong>
                <p>Get notified about products nearing expiry.</p>
              </div>

              <input
                type="checkbox"
                name="expiryAlerts"
                checked={notifications.expiryAlerts}
                onChange={handleNotificationChange}
              />
            </label>

            <label className="notificationItem">
              <div>
                <strong>Email Notifications</strong>
                <p>Enable email notifications for important updates.</p>
              </div>

              <input
                type="checkbox"
                name="emailNotifications"
                checked={notifications.emailNotifications}
                onChange={handleNotificationChange}
              />
            </label>
          </div>
        </section>

        <div className="settingsActions">
          <button type="submit" className="saveSettingsBtn">
            <SaveOutlined />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

export default Settings;
