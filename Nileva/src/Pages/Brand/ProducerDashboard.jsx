
import React from "react";
import "./styles/producerDashboard.css";
import ProducerSidebar from "../components/Sidebar/ProducerSidebar";
import ProducerHeader from "./Components/ProducerHeader";
import KPISection from "./Components/Cards/KPISection";
import SalesOverview from "../components/Charts/SalesOverview";
import ProductViewsChart from "../components/Charts/ProductViewsChart";
import DemandForecast from "../components/Charts/DemandForecast";
import TopProductsTable from "../components/Tables/TopProductsTable";
import RetailersTable from "../components/Tables/RetailersTable";
import BrandSummary from "../components/Brand/BrandSummary";
import RecentActivity from "../components/Activity/RecentActivity";

const ProducerDashboard = () => {
  return (
    <div className="producer-dashboard">

      {/* Sidebar */}
      <ProducerSidebar />

      {/* Main Content */}
      <div className="dashboard-content">

        {/* Header */}
        <ProducerHeader />

        {/* KPI Cards */}
        <KPISection />

        {/* Row 1 */}
        <section className="dashboard-row dashboard-row-large">

          <div className="dashboard-card sales-card">
            <SalesOverview />
          </div>

          <div className="dashboard-card products-card">
            <TopProductsTable />
          </div>

          <div className="dashboard-card brand-card">
            <BrandSummary />
          </div>

        </section>

        {/* Row 2 */}
        <section className="dashboard-row dashboard-row-medium">

          <div className="dashboard-card views-card">
            <ProductViewsChart />
          </div>

          <div className="dashboard-card forecast-card">
            <DemandForecast />
          </div>

          <div className="dashboard-card activity-card">
            <RecentActivity />
          </div>

        </section>

        {/* Bottom Table */}
        <section className="dashboard-row dashboard-row-table">

          <div className="dashboard-card retailers-card">
            <RetailersTable />
          </div>

        </section>

      </div>

    </div>
  );
};

export default ProducerDashboard;

