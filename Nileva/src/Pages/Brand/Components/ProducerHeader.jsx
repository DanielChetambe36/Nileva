// src/producer/components/Header/ProducerHeader.jsx

import React from "react";
import {
  FaSearch,
  FaBell,
  FaEnvelope,
  FaPlus,
  FaCalendarAlt,
  FaChevronDown,
  FaCheckCircle
} from "react-icons/fa";

import "./ProducerHeader.css";

const ProducerHeader = () => {
  return (
    <header className="producer-header">
      {/* Left Section */}
      <div className="header-left">
        <div>
          <h1 className="welcome-title">
            Welcome Back,
            <span className="producer-name">
              {" "}GreenFresh Ltd.
            </span>

            <FaCheckCircle className="verified-icon" />
          </h1>

          <p className="welcome-subtitle">
            Here's what's happening with your brands and products today.
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="header-right">
        {/* Search */}
        <div className="search-box">
          <FaSearch className="search-icon" />

          <input
            type="text"
            placeholder="Search products, brands, retailers..."
          />

        </div>

        {/* Date */}
        <button className="date-btn">
          <FaCalendarAlt />
          <span>July 1 - July 31, 2026</span>

          <FaChevronDown />
        </button>

        {/* Quick Action */}
        <button className="quick-btn">
          <FaPlus />
          Add Product
        </button>

        {/* Messages */}
        <button className="icon-btn">
          <FaEnvelope />
          <span className="badge">4</span>
        </button>

        {/* Notifications */}
        <button className="icon-btn">
          <FaBell />
          <span className="badge">9</span>
        </button>

        {/* User */}
        <div className="profile">
          <img
            src="https://ui-avatars.com/api/?name=GreenFresh"
            alt="Producer"
          />
          <div>
            <h4>GreenFresh Ltd.</h4>
            <span>Verified Producer</span>
          </div>
          <FaChevronDown />
        </div>
      </div>
    </header>
  );
};

export default ProducerHeader;