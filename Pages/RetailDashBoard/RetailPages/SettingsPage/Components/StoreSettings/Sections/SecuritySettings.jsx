// SecuritySettings.jsx

import React, { useState } from "react";
import "./SecuritySettings.css";

const SecuritySettings = () => {

    const [security, setSecurity] = useState({

        passwordExpiry: 90,
        minimumPasswordLength: 10,
        requireUppercase: true,
        requireLowercase: true,
        requireNumbers: true,
        requireSpecialCharacters: true,

        enable2FA: true,
        twoFactorMethod: "Authenticator App",

        loginNotifications: true,
        rememberDevices: true,
        maxLoginAttempts: 5,
        lockoutDuration: 30,

        autoLogout: 15,
        sessionTimeout: 30,

        apiAccess: false,
        apiKeyRotation: 90,

        encryptCustomerData: true,
        encryptPaymentData: true,
        encryptBackups: true,

        employeeIPRestriction: false,
        employeeDeviceApproval: true,

        securityAlerts: true,
        suspiciousLoginAlerts: true,

        automaticBackup: true,
        backupFrequency: "Daily",

        gdprCompliance: true,
        dataRetention: 365
    });

    const handleChange = (e) => {

        const { name, value, type, checked } = e.target;

        setSecurity({

            ...security,

            [name]: type === "checkbox"
                ? checked
                : value

        });

    };

    return (

        <div className="container">

            <div className="settings-header">
                <h1>Security Settings</h1>
                <p>Protect your TradePulse business, employees, customers and data.</p>
            </div>

            {/* Password Security */}

            <div className="settings-card">

                <h2>Password & Authentication</h2>

                <div className="settings-grid">

                    <label>
                        Password Expiry (Days)
                        <input
                            type="number"
                            name="passwordExpiry"
                            value={security.passwordExpiry}
                            onChange={handleChange}
                        />
                    </label>

                    <label>
                        Minimum Password Length
                        <input
                            type="number"
                            name="minimumPasswordLength"
                            value={security.minimumPasswordLength}
                            onChange={handleChange}
                        />
                    </label>

                    <label>
                        <input
                            type="checkbox"
                            name="requireUppercase"
                            checked={security.requireUppercase}
                            onChange={handleChange}
                        />
                        Require Uppercase Letters
                    </label>

                    <label>
                        <input
                            type="checkbox"
                            name="requireLowercase"
                            checked={security.requireLowercase}
                            onChange={handleChange}
                        />
                        Require Lowercase Letters
                    </label>

                    <label>
                        <input
                            type="checkbox"
                            name="requireNumbers"
                            checked={security.requireNumbers}
                            onChange={handleChange}
                        />
                        Require Numbers
                    </label>

                    <label>
                        <input
                            type="checkbox"
                            name="requireSpecialCharacters"
                            checked={security.requireSpecialCharacters}
                            onChange={handleChange}
                        />
                        Require Special Characters
                    </label>

                </div>

            </div>

            {/* Two Factor */}

            <div className="settings-card">

                <h2>Two-Factor Authentication</h2>

                <div className="settings-grid">

                    <label>
                        <input
                            type="checkbox"
                            name="enable2FA"
                            checked={security.enable2FA}
                            onChange={handleChange}
                        />
                        Enable Two-Factor Authentication
                    </label>

                    <label>
                        Verification Method

                        <select
                            name="twoFactorMethod"
                            value={security.twoFactorMethod}
                            onChange={handleChange}
                        >
                            <option>Authenticator App</option>
                            <option>SMS</option>
                            <option>Email</option>
                            <option>Hardware Security Key</option>
                        </select>

                    </label>

                </div>

            </div>

            {/* Login Security */}

            <div className="settings-card">

                <h2>Login Security</h2>

                <div className="settings-grid">

                    <label>
                        Maximum Failed Attempts
                        <input
                            type="number"
                            name="maxLoginAttempts"
                            value={security.maxLoginAttempts}
                            onChange={handleChange}
                        />
                    </label>

                    <label>
                        Lockout Duration (Minutes)
                        <input
                            type="number"
                            name="lockoutDuration"
                            value={security.lockoutDuration}
                            onChange={handleChange}
                        />
                    </label>

                    <label>
                        <input
                            type="checkbox"
                            name="loginNotifications"
                            checked={security.loginNotifications}
                            onChange={handleChange}
                        />
                        Login Notifications
                    </label>

                    <label>
                        <input
                            type="checkbox"
                            name="rememberDevices"
                            checked={security.rememberDevices}
                            onChange={handleChange}
                        />
                        Remember Trusted Devices
                    </label>

                </div>

            </div>

            {/* Session */}

            <div className="settings-card">

                <h2>Session Management</h2>

                <div className="settings-grid">

                    <label>
                        Auto Logout (Minutes)

                        <input
                            type="number"
                            name="autoLogout"
                            value={security.autoLogout}
                            onChange={handleChange}
                        />

                    </label>

                    <label>

                        Session Timeout

                        <input
                            type="number"
                            name="sessionTimeout"
                            value={security.sessionTimeout}
                            onChange={handleChange}
                        />

                    </label>

                </div>

            </div>

            {/* API */}

            <div className="settings-card">

                <h2>API & Integration Security</h2>

                <div className="settings-grid">

                    <label>

                        <input
                            type="checkbox"
                            name="apiAccess"
                            checked={security.apiAccess}
                            onChange={handleChange}
                        />

                        Enable API Access

                    </label>

                    <label>

                        API Key Rotation (Days)

                        <input
                            type="number"
                            name="apiKeyRotation"
                            value={security.apiKeyRotation}
                            onChange={handleChange}
                        />

                    </label>

                </div>

            </div>

            {/* Data */}

            <div className="settings-card">

                <h2>Data Protection</h2>

                <div className="settings-grid">

                    <label>

                        <input
                            type="checkbox"
                            name="encryptCustomerData"
                            checked={security.encryptCustomerData}
                            onChange={handleChange}
                        />

                        Encrypt Customer Data

                    </label>

                    <label>

                        <input
                            type="checkbox"
                            name="encryptPaymentData"
                            checked={security.encryptPaymentData}
                            onChange={handleChange}
                        />

                        Encrypt Payment Data

                    </label>

                    <label>

                        <input
                            type="checkbox"
                            name="encryptBackups"
                            checked={security.encryptBackups}
                            onChange={handleChange}
                        />

                        Encrypt Backups

                    </label>

                </div>

            </div>

            {/* Employee */}

            <div className="settings-card">

                <h2>Employee Security</h2>

                <div className="settings-grid">

                    <label>

                        <input
                            type="checkbox"
                            name="employeeIPRestriction"
                            checked={security.employeeIPRestriction}
                            onChange={handleChange}
                        />

                        Restrict Login by IP

                    </label>

                    <label>

                        <input
                            type="checkbox"
                            name="employeeDeviceApproval"
                            checked={security.employeeDeviceApproval}
                            onChange={handleChange}
                        />

                        Require Device Approval

                    </label>

                </div>

            </div>

            {/* Alerts */}

            <div className="settings-card">

                <h2>Security Alerts</h2>

                <div className="settings-grid">

                    <label>

                        <input
                            type="checkbox"
                            name="securityAlerts"
                            checked={security.securityAlerts}
                            onChange={handleChange}
                        />

                        Enable Security Alerts

                    </label>

                    <label>

                        <input
                            type="checkbox"
                            name="suspiciousLoginAlerts"
                            checked={security.suspiciousLoginAlerts}
                            onChange={handleChange}
                        />

                        Suspicious Login Alerts

                    </label>

                </div>

            </div>

            {/* Backup */}

            <div className="settings-card">

                <h2>Backup & Recovery</h2>

                <div className="settings-grid">

                    <label>

                        <input
                            type="checkbox"
                            name="automaticBackup"
                            checked={security.automaticBackup}
                            onChange={handleChange}
                        />

                        Automatic Backups

                    </label>

                    <label>

                        Backup Frequency

                        <select
                            name="backupFrequency"
                            value={security.backupFrequency}
                            onChange={handleChange}
                        >
                            <option>Hourly</option>
                            <option>Daily</option>
                            <option>Weekly</option>
                            <option>Monthly</option>
                        </select>

                    </label>

                </div>

            </div>

            {/* Compliance */}

            <div className="settings-card">

                <h2>Compliance & Privacy</h2>

                <div className="settings-grid">

                    <label>

                        <input
                            type="checkbox"
                            name="gdprCompliance"
                            checked={security.gdprCompliance}
                            onChange={handleChange}
                        />

                        Enable Privacy Compliance

                    </label>

                    <label>

                        Data Retention (Days)

                        <input
                            type="number"
                            name="dataRetention"
                            value={security.dataRetention}
                            onChange={handleChange}
                        />

                    </label>

                </div>

            </div>

            <div className="settings-actions">

                <button className="btn-secondary">
                    Reset
                </button>

                <button className="btn-primary">
                    Save Security Settings
                </button>

            </div>

        </div>

    );

};

export default SecuritySettings;