const insights = [
  "Milk sales increased by 23% this week.",
  "Bread stock may run out in 3 days.",
  "Rice and cooking oil are frequently bought together.",
  "Supplier ABC delayed deliveries 4 times."
];

function AIInsightsPanel() {
  return (
    <div className="card">
      <h2>AI Insights</h2>

      {insights.map((item, index) => (
        <div className="insight-item" key={index}>
          {item}
        </div>
      ))}
    </div>
  );
}

export default AIInsightsPanel;