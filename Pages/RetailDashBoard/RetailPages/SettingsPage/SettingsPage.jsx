import React, { useState } from "react";
import "./SettingsPage.css";
import RoleManagement from "./Components/Employee/UserRoleManagement";
import EmployeeTabs from "./Components/Employee/Modal/EmployeeTabs";
import StoreBusinessSettings from "./Components/StoreSettings/StoreBusinessSettings";

export default function SettingsPage() {
  const [activeMenu, setActiveMenu] = useState(
    "User & Role Management"
  );

  const menuItems = [
    "User & Role Management",
    "Store & Business Settings",
    "Payment & Finance",
    "Order & Delivery",
    "Notifications & Communication",
    "Security & Privacy",
    "Integration & API",
    "Customization & UI",
    "AI & Automation",
  ];

   const renderPage = () => {
    switch (activeMenu){
      case "User & Role Management":
        return <RoleManagement/>;

      case "Store & Business Settings":
        return <StoreBusinessSettings/>;

      case "Payment & Finance":
        return <OrderManagement />;

      case "Order & Delivery":
        return <CustomerPage />;

      case "Notifications & Communication":
        return <PromotionPage />;

      case "Security & Privacy":
        return <SupplierPage />;

      case "Integration & API":
        return <DeliveryPage />;

      case "Customization & UI":
        return <InsightsPage />;

      case "AI & Automation":
        return <ReportsPage />;   

      default:
        return <InsightsPage />;
    }
  };

  return (
    <div className="settings-container">
      {/* Sidebar */}

      <aside className="sidebar">
        <h2 className="sidebar-title">Settings</h2>

        {menuItems.map((item) => (
          <button
            key={item}
            className={`menu-btn ${
              activeMenu === item ? "active" : ""
            }`}
            onClick={() => setActiveMenu(item)}
          >
            {item}
          </button>
        ))}
      </aside>

      {/* Main Content */}
      <main className="container">
       {renderPage()}
      </main>
    </div>
  );
}