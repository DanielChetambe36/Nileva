import React from "react";
import StatCard from "./StatCard";

export default function StatCardGroup({ data }) {
  return (
    <div className="stats-grid">
      {data.map((item, index) => (
        <StatCard key={index} {...item} />
      ))}
    </div>
  );
}