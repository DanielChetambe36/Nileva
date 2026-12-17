import React from "react";
import "./dashboard.css";

export default function StatCard({ title, value, trend, icon, color }) {
  return (
    <div className="stat-card" style={{ borderLeft: `4px solid ${color}` }}>
      
      <div className="stat-top" style={{width:"160px"}}>
        <div>
        <span className="stat-icon" style={{borderRadius:"15px", 
          background:"#f7d38b", 
          width:"35px",
          marginTop:"-50px"}}>{icon}</span>
          <div style={{marginTop:"20px"}}><h5>Trend</h5></div>
        </div>
        <div id="overView">
        <h3>{title}</h3>
        <h2 style={{fontSize:"15px"}}>{value}</h2>
        <span className={`trend ${trend.startsWith("+") ? "up" : "down"}`}>
          {trend}
        </span>
        </div>
      </div>
    </div>
  );
}