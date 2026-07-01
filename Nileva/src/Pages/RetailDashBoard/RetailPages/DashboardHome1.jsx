import React from "react";
import StatCardGroup from "../../../Components/stat-cards/StartCardGroup";
import stats from "../../../data/stats";

function DashboardHome() {

  return (
    <div className="container">
      <div className="container-header">
            <h1>Dashboard Overview</h1>
      </div>
        <StatCardGroup
          data ={stats}
        />
    </div>
  );
}

export default DashboardHome;