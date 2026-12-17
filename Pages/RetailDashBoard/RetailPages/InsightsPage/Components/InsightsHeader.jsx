function InsightsHeader() {
  return (
    <div className="insights-header card">
      <div>
        <h1>Business Insights</h1>
        <p>Monitor business intelligence and trends</p>
      </div>

      <div className="header-actions">
        <select>
          <option>Last 7 Days</option>
          <option>Last 30 Days</option>
          <option>Last 90 Days</option>
        </select>

        <button>Export Report</button>
      </div>
    </div>
  );
}

export default InsightsHeader;