import React, { useState } from "react";
import "./GeneralSettings.css";

const GeneralSettings = () => {

    const [settings, setSettings] = useState({

        storeName: "TradePulse Store",
        businessName: "TradePulse Retail Ltd",
        storeCode: "TPS-001",
        registration: "BN-284736",
        businessType: "Retail",
        industry: "E-Commerce",
        category: "Smart Retail",
        description: "",

        themeColor: "#1976d2",
        accentColor: "#00b894",

        language: "English",
        currency: "KES",
        country: "Kenya",
        timezone: "Africa/Nairobi",
        dateFormat: "DD/MM/YYYY",
        units: "Metric",

        guestCheckout: true,
        reviews: true,
        wishlist: true,
        ai: true,
        voice: true,
        ar: true,

        email: "info@tradepulse.com",
        support: "support@tradepulse.com",
        phone: "+254700000000",
        whatsapp: "+254700000000",
        website: "www.tradepulse.com",
        facebook: "",
        instagram: "",
        linkedin: "",
        address: ""

    });

    const handleChange = (e) => {

        const { name, value, type, checked } = e.target;

        setSettings({
            ...settings,
            [name]: type === "checkbox" ? checked : value
        });

    };

    const days = [
        ["Monday", "08:00", "18:00"],
        ["Tuesday", "08:00", "18:00"],
        ["Wednesday", "08:00", "18:00"],
        ["Thursday", "08:00", "18:00"],
        ["Friday", "08:00", "20:00"],
        ["Saturday", "09:00", "17:00"],
        ["Sunday", "Closed", ""]
    ];

    return (

        <div className="general-settings">

            <div className="page-header">

                <h1>General Settings</h1>
                <p>Configure your store profile and business preferences</p>

            </div>

            {/* Business Identity */}

            <section className="settings-card">

                <h2>Business Identity</h2>

                <div className="grid-2">

                    <div>
                        <label>Store Name</label>
                        <input
                            name="storeName"
                            value={settings.storeName}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label>Business Name</label>
                        <input
                            name="businessName"
                            value={settings.businessName}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label>Store Code</label>
                        <input
                            name="storeCode"
                            value={settings.storeCode}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label>Business Registration</label>
                        <input
                            name="registration"
                            value={settings.registration}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label>Business Type</label>
                        <input
                            name="businessType"
                            value={settings.businessType}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label>Industry</label>
                        <input
                            name="industry"
                            value={settings.industry}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label>Category</label>
                        <input
                            name="category"
                            value={settings.category}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label>Description</label>
                        <textarea
                            rows="4"
                            name="description"
                            value={settings.description}
                            onChange={handleChange}
                        />
                    </div>

                </div>

            </section>

            {/* Branding */}

            <section className="settings-card">

                <h2>Branding</h2>

                <div className="upload-grid">

                    <div>
                        <label>Store Logo</label>
                        <input type="file"/>
                    </div>

                    <div>
                        <label>Cover Banner</label>
                        <input type="file"/>
                    </div>

                    <div>
                        <label>Favicon</label>
                        <input type="file"/>
                    </div>

                    <div>
                        <label>Theme Color</label>
                        <input
                            type="color"
                            name="themeColor"
                            value={settings.themeColor}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label>Accent Color</label>
                        <input
                            type="color"
                            name="accentColor"
                            value={settings.accentColor}
                            onChange={handleChange}
                        />
                    </div>

                </div>

            </section>

            {/* Localization */}

            <section className="settings-card">

                <h2>Localization</h2>

                <div className="grid-2">

                    <input
                        name="language"
                        value={settings.language}
                        onChange={handleChange}
                        placeholder="Language"
                    />

                    <input
                        name="currency"
                        value={settings.currency}
                        onChange={handleChange}
                        placeholder="Currency"
                    />

                    <input
                        name="country"
                        value={settings.country}
                        onChange={handleChange}
                        placeholder="Country"
                    />

                    <input
                        name="timezone"
                        value={settings.timezone}
                        onChange={handleChange}
                        placeholder="Timezone"
                    />

                    <input
                        name="dateFormat"
                        value={settings.dateFormat}
                        onChange={handleChange}
                        placeholder="Date Format"
                    />

                    <input
                        name="units"
                        value={settings.units}
                        onChange={handleChange}
                        placeholder="Units"
                    />

                </div>

            </section>

            {/* Store Preferences */}

            <section className="settings-card">

                <h2>Store Preferences</h2>

                <div className="toggle-grid">

                    {[
                        ["guestCheckout","Guest Checkout"],
                        ["reviews","Product Reviews"],
                        ["wishlist","Wishlist"],
                        ["ai","AI Recommendations"],
                        ["voice","Voice Search"],
                        ["ar","AR Shopping"]
                    ].map(([key,label])=>(
                        <label key={key} className="toggle">

                            <input
                                type="checkbox"
                                name={key}
                                checked={settings[key]}
                                onChange={handleChange}
                            />

                            {label}

                        </label>
                    ))}

                </div>

            </section>

            {/* Business Hours */}

            <section className="settings-card">

                <h2>Business Hours</h2>

                <table className="hours-table">

                    <tbody>

                    {days.map(day=>(
                        <tr key={day[0]}>
                            <td>{day[0]}</td>
                            <td>{day[1]}</td>
                            <td>{day[2]}</td>
                        </tr>
                    ))}

                    </tbody>

                </table>

            </section>

            {/* Contact */}

            <section className="settings-card">

                <h2>Contact Information</h2>

                <div className="grid-2">

                    <input
                        placeholder="Email"
                        name="email"
                        value={settings.email}
                        onChange={handleChange}
                    />

                    <input
                        placeholder="Support Email"
                        name="support"
                        value={settings.support}
                        onChange={handleChange}
                    />

                    <input
                        placeholder="Phone"
                        name="phone"
                        value={settings.phone}
                        onChange={handleChange}
                    />

                    <input
                        placeholder="WhatsApp"
                        name="whatsapp"
                        value={settings.whatsapp}
                        onChange={handleChange}
                    />

                    <input
                        placeholder="Website"
                        name="website"
                        value={settings.website}
                        onChange={handleChange}
                    />

                    <input
                        placeholder="Facebook"
                        name="facebook"
                        value={settings.facebook}
                        onChange={handleChange}
                    />

                    <input
                        placeholder="Instagram"
                        name="instagram"
                        value={settings.instagram}
                        onChange={handleChange}
                    />

                    <input
                        placeholder="LinkedIn"
                        name="linkedin"
                        value={settings.linkedin}
                        onChange={handleChange}
                    />

                    <textarea
                        rows="3"
                        placeholder="Physical Address"
                        name="address"
                        value={settings.address}
                        onChange={handleChange}
                    />

                </div>

            </section>

            {/* Profile Completion */}

            <section className="settings-card">

                <h2>Profile Completion</h2>

                <progress value="82" max="100"></progress>

                <span>82%</span>

                <ul className="check-list">

                    <li>✅ Business Information</li>
                    <li>✅ Branding</li>
                    <li>✅ Localization</li>
                    <li>⚠ Business Hours</li>
                    <li>⚠ Verification</li>

                </ul>

            </section>

            {/* Footer */}

            <div className="action-buttons">

                <button className="reset-btn">Reset</button>

                <button className="cancel-btn">Cancel</button>

                <button className="save-btn">Save Changes</button>

            </div>

        </div>

    );

};

export default GeneralSettings;