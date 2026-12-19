// src/producer/components/Cards/KPICard.jsx

import React from "react";
import {
  FaArrowUp,
  FaArrowDown
} from "react-icons/fa";

import "./KPICard.css";

const KPICard = ({title, value, icon, change, trend,subtitle, color = "#2E7D32"}) => {
  return (
    <div className="kpi-card">
      <div className="kpi-top">
        <div className="kpi-icon" style={{ backgroundColor: `${color}15`, color: color }} >
          {icon}
        </div>

        <div className={`trend-badge ${ trend === "up" ? "positive" : "negative"}`}>
          { trend === "up" ? <FaArrowUp /> : <FaArrowDown />}
          {change}
        </div>
      </div>

      <div className="kpi-content">
        <h4 className="kpi-title">
          {title}
        </h4>

        <h2 className="kpi-value">
          {value}
        </h2>

        <p className="kpi-subtitle">
          {subtitle}
        </p>
      </div>
    </div>

  );
};

export default KPICard;