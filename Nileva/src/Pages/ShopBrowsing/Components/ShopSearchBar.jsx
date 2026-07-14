import React from "react";
import "./ShopSearchBar.css";

const ShopSearchBar = ({ value, onChange }) => {
  return (
    <div className="shop-search-bar">

      <div className="search-input-wrapper">

        <span className="search-icon">
          <i className="fas fa-search"></i>
        </span>

        <input
          type="text"
          placeholder="Search shops, categories or locations..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />

      </div>

      <button className="location-btn">
        <i className="fas fa-location-dot"></i>
        Near Me
      </button>

      <button className="filter-btn">
        <i className="fas fa-sliders"></i>
        Filters
      </button>

    </div>
  );
};

export default ShopSearchBar;