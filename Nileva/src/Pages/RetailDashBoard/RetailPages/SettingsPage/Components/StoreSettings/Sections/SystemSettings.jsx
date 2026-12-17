import React, { useState } from "react";
import "./SystemSettings.css";

const SystemSettings = () => {
  const [settings, setSettings] = useState({
    // System Information
    storeVersion: "TradePulse v2.5.1",
    environment: "Production",
    timezone: "Africa/Nairobi",
    language: "English",
    dateFormat: "DD/MM/YYYY",

    // Performance
    cacheEnabled: true,
    autoOptimize: true,
    lazyLoading: true,
    compression: true,

    // Maintenance
    maintenanceMode: false,
    maintenanceMessage:
      "Our store is currently under maintenance. Please check back later.",
    scheduledMaintenance: "Sunday 02:00 AM",

    // Backup
    autoBackup: true,
    backupFrequency: "Daily",
    backupRetention: "30 Days",
    cloudBackup: true,

    // Logging
    activityLogging: true,
    errorLogging: true,
    auditLogging: true,
    logRetention: "90 Days",

    // API
    apiEnabled: true,
    apiRateLimit: "1000 Requests / Hour",
    webhookEnabled: true,

    // Notifications
    systemAlerts: true,
    emailNotifications: true,
    smsNotifications: false,

    // Data Retention
    retainOrders: "7 Years",
    retainCustomers: "5 Years",
    retainEmployees: "3 Years",

    // Security
    forceHttps: true,
    autoLogout: "30 Minutes",
    maxLoginAttempts: 5,

    // Advanced
    debugMode: false,
    betaFeatures: false,
    developerMode: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setSettings({
      ...settings,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(settings);
    alert("System settings saved successfully.");
  };

  return (
    <div className="system-settings">
      <div className="page-header">
        <h1>System Settings</h1>
        <p>Configure system behavior, maintenance, performance and backups.</p>
      </div>

      <form onSubmit={handleSubmit}>

        {/* System Information */}
        <section className="settings-card">
          <h2>System Information</h2>

          <div className="form-grid">

            <div className="form-group">
              <label>System Version</label>
              <input
                type="text"
                name="storeVersion"
                value={settings.storeVersion}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Environment</label>
              <select
                name="environment"
                value={settings.environment}
                onChange={handleChange}
              >
                <option>Production</option>
                <option>Development</option>
                <option>Testing</option>
              </select>
            </div>

            <div className="form-group">
              <label>Timezone</label>
              <input
                type="text"
                name="timezone"
                value={settings.timezone}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Language</label>
              <select
                name="language"
                value={settings.language}
                onChange={handleChange}
              >
                <option>English</option>
                <option>French</option>
                <option>Swahili</option>
              </select>
            </div>

            <div className="form-group">
              <label>Date Format</label>
              <select
                name="dateFormat"
                value={settings.dateFormat}
                onChange={handleChange}
              >
                <option>DD/MM/YYYY</option>
                <option>MM/DD/YYYY</option>
                <option>YYYY-MM-DD</option>
              </select>
            </div>

          </div>
        </section>

        {/* Performance */}
        <section className="settings-card">
          <h2>Performance</h2>

          <div className="checkbox-grid">

            <label>
              <input
                type="checkbox"
                name="cacheEnabled"
                checked={settings.cacheEnabled}
                onChange={handleChange}
              />
              Enable Cache
            </label>

            <label>
              <input
                type="checkbox"
                name="autoOptimize"
                checked={settings.autoOptimize}
                onChange={handleChange}
              />
              Automatic Optimization
            </label>

            <label>
              <input
                type="checkbox"
                name="lazyLoading"
                checked={settings.lazyLoading}
                onChange={handleChange}
              />
              Lazy Loading
            </label>

            <label>
              <input
                type="checkbox"
                name="compression"
                checked={settings.compression}
                onChange={handleChange}
              />
              Enable Compression
            </label>

          </div>
        </section>

        {/* Maintenance */}
        <section className="settings-card">
          <h2>Maintenance</h2>

          <div className="checkbox-grid">

            <label>
              <input
                type="checkbox"
                name="maintenanceMode"
                checked={settings.maintenanceMode}
                onChange={handleChange}
              />
              Maintenance Mode
            </label>

          </div>

          <div className="form-grid">

            <div className="form-group full-width">
              <label>Maintenance Message</label>

              <textarea
                rows="4"
                name="maintenanceMessage"
                value={settings.maintenanceMessage}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Scheduled Maintenance</label>

              <input
                type="text"
                name="scheduledMaintenance"
                value={settings.scheduledMaintenance}
                onChange={handleChange}
              />
            </div>

          </div>
        </section>

        {/* Backup */}
        <section className="settings-card">
          <h2>Backup & Recovery</h2>

          <div className="checkbox-grid">

            <label>
              <input
                type="checkbox"
                name="autoBackup"
                checked={settings.autoBackup}
                onChange={handleChange}
              />
              Automatic Backup
            </label>

            <label>
              <input
                type="checkbox"
                name="cloudBackup"
                checked={settings.cloudBackup}
                onChange={handleChange}
              />
              Cloud Backup
            </label>

          </div>

          <div className="form-grid">

            <div className="form-group">
              <label>Backup Frequency</label>

              <select
                name="backupFrequency"
                value={settings.backupFrequency}
                onChange={handleChange}
              >
                <option>Daily</option>
                <option>Weekly</option>
                <option>Monthly</option>
              </select>
            </div>

            <div className="form-group">
              <label>Retention Period</label>

              <input
                type="text"
                name="backupRetention"
                value={settings.backupRetention}
                onChange={handleChange}
              />
            </div>

          </div>
        </section>

        {/* Logging */}
        <section className="settings-card">
          <h2>Logging & Monitoring</h2>

          <div className="checkbox-grid">

            <label>
              <input
                type="checkbox"
                name="activityLogging"
                checked={settings.activityLogging}
                onChange={handleChange}
              />
              Activity Logging
            </label>

            <label>
              <input
                type="checkbox"
                name="errorLogging"
                checked={settings.errorLogging}
                onChange={handleChange}
              />
              Error Logging
            </label>

            <label>
              <input
                type="checkbox"
                name="auditLogging"
                checked={settings.auditLogging}
                onChange={handleChange}
              />
              Audit Logging
            </label>

          </div>

          <div className="form-group">
            <label>Log Retention</label>

            <input
              type="text"
              name="logRetention"
              value={settings.logRetention}
              onChange={handleChange}
            />
          </div>

        </section>

        {/* API */}
        <section className="settings-card">
          <h2>API Configuration</h2>

          <div className="checkbox-grid">

            <label>
              <input
                type="checkbox"
                name="apiEnabled"
                checked={settings.apiEnabled}
                onChange={handleChange}
              />
              Enable API

            </label>

            <label>
              <input
                type="checkbox"
                name="webhookEnabled"
                checked={settings.webhookEnabled}
                onChange={handleChange}
              />
              Enable Webhooks
            </label>

          </div>

          <div className="form-group">
            <label>API Rate Limit</label>

            <input
              type="text"
              name="apiRateLimit"
              value={settings.apiRateLimit}
              onChange={handleChange}
            />
          </div>

        </section>

        {/* Notifications */}
        <section className="settings-card">
          <h2>System Notifications</h2>

          <div className="checkbox-grid">

            <label>
              <input
                type="checkbox"
                name="systemAlerts"
                checked={settings.systemAlerts}
                onChange={handleChange}
              />
              System Alerts
            </label>

            <label>
              <input
                type="checkbox"
                name="emailNotifications"
                checked={settings.emailNotifications}
                onChange={handleChange}
              />
              Email Notifications
            </label>

            <label>
              <input
                type="checkbox"
                name="smsNotifications"
                checked={settings.smsNotifications}
                onChange={handleChange}
              />
              SMS Notifications
            </label>

          </div>

        </section>

        {/* Security */}
        <section className="settings-card">
          <h2>Security Policies</h2>

          <div className="checkbox-grid">

            <label>
              <input
                type="checkbox"
                name="forceHttps"
                checked={settings.forceHttps}
                onChange={handleChange}
              />
              Force HTTPS
            </label>

          </div>

          <div className="form-grid">

            <div className="form-group">
              <label>Auto Logout</label>

              <input
                type="text"
                name="autoLogout"
                value={settings.autoLogout}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Maximum Login Attempts</label>

              <input
                type="number"
                name="maxLoginAttempts"
                value={settings.maxLoginAttempts}
                onChange={handleChange}
              />
            </div>

          </div>
        </section>

        {/* Advanced */}
        <section className="settings-card">
          <h2>Advanced Settings</h2>

          <div className="checkbox-grid">

            <label>
              <input
                type="checkbox"
                name="debugMode"
                checked={settings.debugMode}
                onChange={handleChange}
              />
              Debug Mode
            </label>

            <label>
              <input
                type="checkbox"
                name="betaFeatures"
                checked={settings.betaFeatures}
                onChange={handleChange}
              />
              Enable Beta Features
            </label>

            <label>
              <input
                type="checkbox"
                name="developerMode"
                checked={settings.developerMode}
                onChange={handleChange}
              />
              Developer Mode
            </label>

          </div>
        </section>

        <div className="button-row">
          <button type="submit" className="save-btn">
            Save System Settings
          </button>
        </div>

      </form>
    </div>
  );
};

export default SystemSettings;