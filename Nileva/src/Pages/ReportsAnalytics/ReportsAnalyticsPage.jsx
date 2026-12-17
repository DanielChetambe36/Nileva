import { useState } from "react";
import SideNav from "./Components/SideNav";
import ReportSection from "./Components/ReportSection";
import MetricCard from "./Components/MetricCard";
import ReportModal from "./Components/ReportModal";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import "./ReportsAnalytics.css";

const sections = [
  {
    id: "sales",
    label: "Sales Reports"
  },
  {
    id: "inventory",
    label: "Inventory Reports"
  },
  {
    id: "financial",
    label: "Financial Reports"
  },
  {
    id: "customers",
    label: "Customer Reports"
  },
  {
    id: "analytics",
    label: "Analytics Reports"
  }
];

function ReportsAnalyticsPage() {

  const [selectedSection, setSelectedSection] =
    useState("sales");

  const [showModal, setShowModal] =
    useState(false);

  return (
    <div className="reports-layout">

      <SideNav
        sections={sections}
        selectedSection={selectedSection}
        setSelectedSection={setSelectedSection}
      />

      <div className="reports-content">

        <ReportSection
          title="Sales Reports"
          id="sales"
        >

          <div className="metrics-grid">

            <MetricCard
              title="Total Revenue"
              value="$12,450"
            />

            <MetricCard
              title="Average Order Value"
              value="$55.20"
            />

            <MetricCard
              title="Peak Period"
              value="Sat 2PM"
            />

          </div>

          <button
            className="action-btn"
            onClick={() => setShowModal(true)}
          >
            View Drilldown
          </button>

        </ReportSection>

        <ReportSection
          title="Inventory Reports"
          id="inventory"
        >
          <div className="metrics-grid">

            <MetricCard
              title="Total SKUs"
              value="320"
            />

            <MetricCard
              title="Low Stock"
              value="12"
            />

            <MetricCard
              title="Dead Stock"
              value="8"
            />

          </div>
        </ReportSection>

      </div>

      {
        showModal &&
        <ReportModal
          title="Sales Drilldown"
          onClose={() => setShowModal(false)}
        >
          Detailed sales information goes here.
        </ReportModal>
      }

    </div>
  );
}

export default ReportsAnalyticsPage;