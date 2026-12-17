
// src/producer/components/Sidebar/ProducerSidebar.jsx

import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaTags,
  FaBoxes,
  FaCloudUploadAlt,
  FaChartLine,
  FaStore,
  FaShoppingCart,
  FaStar,
  FaBullhorn,
  FaChartPie,
  FaRobot,
  FaFileAlt,
  FaCertificate,
  FaCog,
  FaQuestionCircle,
  FaSignOutAlt,
  FaCheckCircle
} from "react-icons/fa";

import "./ProducerSidebar.css";

const ProducerSidebar = () => {

  const menuItems = [
    {
      title: "Dashboard",
      icon: <FaTachometerAlt />,
      path: "/producer/dashboard"
    },
    {
      title: "Brands",
      icon: <FaTags />,
      path: "/producer/brands"
    },
    {
      title: "Products",
      icon: <FaBoxes />,
      path: "/producer/products"
    },
    {
      title: "Upload Center",
      icon: <FaCloudUploadAlt />,
      path: "/producer/upload-center"
    },
    {
      title: "Product Performance",
      icon: <FaChartLine />,
      path: "/producer/product-performance"
    },
    {
      title: "Retailers Using Products",
      icon: <FaStore />,
      path: "/producer/retailers"
    },
    {
      title: "Orders & Demand",
      icon: <FaShoppingCart />,
      path: "/producer/orders-demand"
    },
    {
      title: "Reviews & Ratings",
      icon: <FaStar />,
      path: "/producer/reviews"
    },
    {
      title: "Promotions",
      icon: <FaBullhorn />,
      path: "/producer/promotions"
    },
    {
      title: "Analytics",
      icon: <FaChartPie />,
      path: "/producer/analytics"
    },
    {
      title: "AI Insights",
      icon: <FaRobot />,
      path: "/producer/ai-insights",
      badge: "NEW"
    },
    {
      title: "Reports",
      icon: <FaFileAlt />,
      path: "/producer/reports"
    },
    {
      title: "Certificates",
      icon: <FaCertificate />,
      path: "/producer/certificates"
    },
    {
      title: "Settings",
      icon: <FaCog />,
      path: "/producer/settings"
    }
  ];

  return (
    <aside className="producer-sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <h2>
          Trade<span>Pulse</span>
        </h2>
        <p>Producer Portal</p>
      </div>

      {/* Producer Card */}
      <div className="producer-card">
        <div className="producer-avatar">
          G
        </div>
        <div className="producer-info">
          <h4>
            GreenFresh Ltd.
          </h4>
          <p>
            <FaCheckCircle className="verified" />
            Verified Producer
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sidebar-menu">
        {menuItems.map((item) => (
          <NavLink
            key={item.title}
            to={item.path}
            className={({ isActive }) =>
              isActive
                ? "menu-item active"
                : "menu-item"
            }
          >
            <span className="menu-icon">
              {item.icon}
            </span>

            <span className="menu-title">
              {item.title}
            </span>

            {item.badge && (
              <span className="menu-badge">
                {item.badge}
              </span>
            )}

          </NavLink>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="sidebar-footer">
        <div className="support-card">
          <FaQuestionCircle className="support-icon" />
          <div>
            <h4>Need Help?</h4>
            <p>
              Visit our Help Center or contact support.
            </p>
            <button>
              Get Support
            </button>
          </div>
        </div>

        <button className="logout-btn">
          <FaSignOutAlt />
          Log Out
        </button>
      </div>
    </aside>
  );
};

export default ProducerSidebar;
