import "./settings.css"
function UserSettings(){
    return(
        <>
{/**HEADER */}
<header class="header2">
    <a href="useraccount.html"><button class="back-btn">←</button></a>
    <h1>Settings</h1>
</header>

{/**SEARCH BAR */}
<div class="search-container">
    <input type="text" id="settingsSearch" placeholder="Search settings..."/>
</div>

{/**SETTINGS CONTENT */}
<div class="settings-container">

    {/**ACCOUNT & PROFILE */}
    <div class="settings-section">
        <h2>Account & Profile</h2>
        <div class="setting-item">Edit Profile</div>
        <div class="setting-item">Change Password</div>
        <div class="setting-item">Manage Addresses</div>
        <div class="setting-item">Language & Currency</div>
    </div>

    {/**PAYMENT & SUBSCRIPTION */}
    <div class="settings-section">
        <h2>Payment & Subscription</h2>
        <div class="setting-item">Saved Payment Methods</div>
        <div class="setting-item">Manage AutoPay</div>
        <div class="setting-item">Subscriptions</div>
        <div class="setting-item">Loyalty Points & Coupons</div>
    </div>

    {/**NOTIFICATIONS */}
    <div class="settings-section">
        <h2>Notification Preferences</h2>
        <div class="toggle-item">
            Push Notifications
            <label class="switch">
                <input type="checkbox" checked/>
                <span class="slider"></span>
            </label>
        </div>
        <div class="toggle-item">
            Order Updates
            <label class="switch">
                <input type="checkbox" checked/>
                <span class="slider"></span>
            </label>
        </div>
        <div class="toggle-item">
            Promotions
            <label class="switch">
                <input type="checkbox"/>
                <span class="slider"></span>
            </label>
        </div>
        <div class="toggle-item">
            Email & SMS Alerts
            <label class="switch">
                <input type="checkbox"/>
                <span class="slider"></span>
            </label>
        </div>
    </div>

    {/**PRIVACY & SECURITY */}
    <div class="settings-section">
        <h2>Privacy & Security</h2>
        <div class="setting-item">Privacy Preferences</div>
        <div class="setting-item">Ad Preferences</div>
        <div class="toggle-item">
            Two-Factor Authentication
            <label class="switch">
                <input type="checkbox"/>
                <span class="slider"></span>
            </label>
        </div>
        <div class="toggle-item">
            Biometric Login
            <label class="switch">
                <input type="checkbox"/>
                <span class="slider"></span>
            </label>
        </div>
        <div class="setting-item">Connected Devices</div>
        <div class="setting-item">Download Account Data</div>
        <div class="setting-item danger">Request Data Deletion</div>
    </div>

    {/**SHOPPING */}
    <div class="settings-section">
        <h2>Shopping & Orders</h2>
        <div class="setting-item">Order History</div>
        <div class="setting-item">Wishlist Management</div>
        <div class="setting-item">Default Delivery Preference</div>
        <div class="setting-item">Return & Refund Settings</div>
    </div>

    {/**SUPPORT */}
    <div class="settings-section">
        <h2>Support & Help</h2>
        <div class="setting-item">FAQs</div>
        <div class="setting-item">Contact Support</div>
        <div class="setting-item">Live Chat</div>
        <div class="setting-item">Community Forum</div>
        <div class="setting-item">User Guide</div>
    </div>

    {/** APP SETTINGS */}
    <div class="settings-section">
        <h2>App Settings</h2>
        <div class="toggle-item">
            Dark Mode
            <label class="switch">
                <input type="checkbox" id="darkModeToggle"/>
                <span class="slider"></span>
            </label>
        </div>
        <div class="setting-item">Language & Region</div>
        <div class="setting-item">Clear Cache</div>
        <div class="setting-item">App Version 1.0.0</div>
    </div>

    {/**ACCOUNT MANAGEMENT */}
    <div class="settings-section">
        <h2>Account Management</h2>
        <div class="setting-item logout" id="logoutBtn">Logout</div>
        <div class="setting-item danger" id="deleteAccountBtn">Delete Account</div>
    </div>

</div>
{/**BOTTOM NAVIGATION */}
<nav class="bottom-nav">
    <div>Home</div>
    <div>Orders</div>
    <div>Cart</div>
    <div>Wishlist</div>
    <div class="active">Profile</div>
</nav>
</>
    );
}

export default UserSettings