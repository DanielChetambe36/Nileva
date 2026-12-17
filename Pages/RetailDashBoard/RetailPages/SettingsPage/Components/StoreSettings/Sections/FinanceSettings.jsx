import React, { useState } from "react";
import "./FinanceSettings.css";

const FinanceSettings = () => {
    const [settings, setSettings] = useState({
        // Payment Methods
        cash: true,
        creditCard: true,
        debitCard: true,
        mobileMoney: true,
        wallet: true,
        bankTransfer: true,
        qrPayments: false,
        giftCards: false,
        storeCredit: true,
        bnpl: false,

        // Currency
        defaultCurrency: "KES",
        supportedCurrencies: "KES, USD, EUR",
        exchangeRateSource: "Open Exchange Rates",
        autoExchange: true,
        roundPrices: false,
        symbolPosition: "Before",

        // Banking
        bankName: "",
        accountName: "",
        accountNumber: "",
        branch: "",
        swift: "",
        iban: "",
        settlementAccount: "",
        payoutFrequency: "Daily",

        // Tax
        defaultTax: "16",
        vat: "16",
        withholdingTax: "5",
        importTax: "0",
        exportTax: "0",
        taxInclusive: true,
        taxExemptProducts: false,
        taxCategory: "Standard",

        // Invoice
        invoicePrefix: "INV",
        invoiceFormat: "INV-000001",
        receiptTemplate: "Standard",
        invoiceFooter: "",
        companyLogo: null,
        digitalSignature: false,
        autoEmailInvoice: true,
        autoPrintReceipt: false,

        // Refunds
        refundWindow: "30",
        partialRefund: true,
        autoRefund: false,
        refundApproval: true,
        returnPeriod: "30",
        restockingFee: "0",
        exchangePolicy: "Exchange Only",

        // Notifications
        largeTransaction: true,
        failedPayment: true,
        refundProcessed: true,
        dailySales: true,
        weeklyReport: true,
        monthlyReport: true,
        taxReminder: true,

        // Automation
        autoInvoice: true,
        autoReceipt: true,
        autoPaymentReminder: true,
        autoTaxCalculation: true,
        autoExpenseCategory: false,
        autoCurrencyConversion: true,

        // Integrations
        quickbooks: false,
        xero: false,
        sage: false,
        zoho: false,
        exportCSV: true,
        exportExcel: true,
        apiIntegration: false
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setSettings({
            ...settings,
            [name]: type === "checkbox" ? checked : value
        });
    };

    return (
        <div className="finance-settings">

            <div className="page-header">
                <h2>Finance Settings</h2>
                <p>Manage payments, taxes, banking, accounting and automation.</p>
            </div>

            {/* Payment Methods */}

            <section className="settings-card">
                <h3>Payment Methods</h3>

                <div className="checkbox-grid">
                    {[
                        ["cash", "Cash"],
                        ["creditCard", "Credit Card"],
                        ["debitCard", "Debit Card"],
                        ["mobileMoney", "Mobile Money"],
                        ["wallet", "TradePulse Wallet"],
                        ["bankTransfer", "Bank Transfer"],
                        ["qrPayments", "QR Payments"],
                        ["giftCards", "Gift Cards"],
                        ["storeCredit", "Store Credit"],
                        ["bnpl", "Buy Now Pay Later"]
                    ].map(([key, label]) => (
                        <label key={key}>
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

            {/* Currency */}

            <section className="settings-card">
                <h3>Currency</h3>

                <div className="form-grid">

                    <div>
                        <label>Default Currency</label>
                        <input
                            name="defaultCurrency"
                            value={settings.defaultCurrency}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label>Supported Currencies</label>
                        <input
                            name="supportedCurrencies"
                            value={settings.supportedCurrencies}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label>Exchange Rate Source</label>
                        <input
                            name="exchangeRateSource"
                            value={settings.exchangeRateSource}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label>Currency Symbol Position</label>
                        <select
                            name="symbolPosition"
                            value={settings.symbolPosition}
                            onChange={handleChange}
                        >
                            <option>Before</option>
                            <option>After</option>
                        </select>
                    </div>

                </div>

                <label>
                    <input
                        type="checkbox"
                        name="autoExchange"
                        checked={settings.autoExchange}
                        onChange={handleChange}
                    />
                    Automatic Exchange Updates
                </label>

                <label>
                    <input
                        type="checkbox"
                        name="roundPrices"
                        checked={settings.roundPrices}
                        onChange={handleChange}
                    />
                    Round Prices
                </label>

            </section>

            {/* Banking */}

            <section className="settings-card">
                <h3>Banking</h3>

                <div className="form-grid">

                    {[
                        ["bankName", "Bank Name"],
                        ["accountName", "Account Name"],
                        ["accountNumber", "Account Number"],
                        ["branch", "Branch"],
                        ["swift", "Swift Code"],
                        ["iban", "IBAN"],
                        ["settlementAccount", "Settlement Account"]
                    ].map(([key, label]) => (
                        <div key={key}>
                            <label>{label}</label>
                            <input
                                name={key}
                                value={settings[key]}
                                onChange={handleChange}
                            />
                        </div>
                    ))}

                    <div>
                        <label>Payout Frequency</label>

                        <select
                            name="payoutFrequency"
                            value={settings.payoutFrequency}
                            onChange={handleChange}
                        >
                            <option>Daily</option>
                            <option>Weekly</option>
                            <option>Monthly</option>
                        </select>

                    </div>

                </div>
            </section>

            {/* Tax */}

            <section className="settings-card">
                <h3>Tax Configuration</h3>

                <div className="form-grid">

                    {[
                        ["defaultTax", "Default Tax (%)"],
                        ["vat", "VAT (%)"],
                        ["withholdingTax", "Withholding Tax (%)"],
                        ["importTax", "Import Tax (%)"],
                        ["exportTax", "Export Tax (%)"]
                    ].map(([key, label]) => (
                        <div key={key}>
                            <label>{label}</label>
                            <input
                                name={key}
                                value={settings[key]}
                                onChange={handleChange}
                            />
                        </div>
                    ))}

                    <div>
                        <label>Tax Category</label>
                        <input
                            name="taxCategory"
                            value={settings.taxCategory}
                            onChange={handleChange}
                        />
                    </div>

                </div>

                <label>
                    <input
                        type="checkbox"
                        name="taxInclusive"
                        checked={settings.taxInclusive}
                        onChange={handleChange}
                    />
                    Tax Inclusive Pricing
                </label>

                <label>
                    <input
                        type="checkbox"
                        name="taxExemptProducts"
                        checked={settings.taxExemptProducts}
                        onChange={handleChange}
                    />
                    Tax Exempt Products
                </label>

            </section>

            {/* Invoice */}

            <section className="settings-card">
                <h3>Invoice & Receipt</h3>

                <div className="form-grid">

                    {[
                        ["invoicePrefix", "Invoice Prefix"],
                        ["invoiceFormat", "Invoice Number Format"],
                        ["receiptTemplate", "Receipt Template"],
                        ["invoiceFooter", "Invoice Footer"]
                    ].map(([key, label]) => (
                        <div key={key}>
                            <label>{label}</label>
                            <input
                                name={key}
                                value={settings[key]}
                                onChange={handleChange}
                            />
                        </div>
                    ))}

                    <div>
                        <label>Company Logo</label>
                        <input type="file" />
                    </div>

                </div>

                <div className="checkbox-grid">
                    {[
                        ["digitalSignature", "Digital Signature"],
                        ["autoEmailInvoice", "Auto Email Invoice"],
                        ["autoPrintReceipt", "Auto Print Receipt"]
                    ].map(([key, label]) => (
                        <label key={key}>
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

            {/* Refunds */}

            <section className="settings-card">
                <h3>Refunds</h3>

                <div className="form-grid">

                    {[
                        ["refundWindow", "Refund Window (Days)"],
                        ["returnPeriod", "Return Period"],
                        ["restockingFee", "Restocking Fee (%)"],
                        ["exchangePolicy", "Exchange Policy"]
                    ].map(([key, label]) => (
                        <div key={key}>
                            <label>{label}</label>
                            <input
                                name={key}
                                value={settings[key]}
                                onChange={handleChange}
                            />
                        </div>
                    ))}

                </div>

                <div className="checkbox-grid">

                    {[
                        ["partialRefund", "Allow Partial Refund"],
                        ["autoRefund", "Auto Refund"],
                        ["refundApproval", "Refund Approval Required"]
                    ].map(([key, label]) => (
                        <label key={key}>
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

            {/* Notifications */}

            <section className="settings-card">
                <h3>Financial Notifications</h3>

                <div className="checkbox-grid">

                    {[
                        ["largeTransaction", "Large Transaction Alert"],
                        ["failedPayment", "Failed Payment"],
                        ["refundProcessed", "Refund Processed"],
                        ["dailySales", "Daily Sales Report"],
                        ["weeklyReport", "Weekly Report"],
                        ["monthlyReport", "Monthly Report"],
                        ["taxReminder", "Tax Reminder"]
                    ].map(([key, label]) => (
                        <label key={key}>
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

            {/* Automation */}

            <section className="settings-card">
                <h3>Financial Automation</h3>

                <div className="checkbox-grid">

                    {[
                        ["autoInvoice", "Auto Invoice"],
                        ["autoReceipt", "Auto Receipt"],
                        ["autoPaymentReminder", "Auto Payment Reminder"],
                        ["autoTaxCalculation", "Auto Tax Calculation"],
                        ["autoExpenseCategory", "Auto Expense Categorization"],
                        ["autoCurrencyConversion", "Auto Currency Conversion"]
                    ].map(([key, label]) => (
                        <label key={key}>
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

            {/* Integrations */}

            <section className="settings-card">
                <h3>Accounting Integration</h3>

                <div className="checkbox-grid">

                    {[
                        ["quickbooks", "QuickBooks"],
                        ["xero", "Xero"],
                        ["sage", "Sage"],
                        ["zoho", "Zoho Books"],
                        ["exportCSV", "Export CSV"],
                        ["exportExcel", "Export Excel"],
                        ["apiIntegration", "API Integration"]
                    ].map(([key, label]) => (
                        <label key={key}>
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

            <div className="settings-actions">
                <button className="btn-secondary">Reset</button>
                <button className="btn-primary">Save Changes</button>
            </div>

        </div>
    );
};

export default FinanceSettings;