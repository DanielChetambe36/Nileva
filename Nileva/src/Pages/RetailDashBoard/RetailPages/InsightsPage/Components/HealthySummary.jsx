const metrics = [
  {
    title: "Revenue",
    value: "KES 1.25M",
    growth: "+18%"
  },
  {
    title: "Profit",
    value: "KES 420K",
    growth: "+15%"
  },
  {
    title: "Orders",
    value: "2,345",
    growth: "+12%"
  },
  {
    title: "Customers",
    value: "850",
    growth: "+8%"
  }
];

function HealthSummary() {
  return (
    <div className="health-grid">
      {metrics.map((item) => (
        <div className="metric-card card" key={item.title}>
          <h3>{item.title}</h3>
          <h2>{item.value}</h2>
          <span>{item.growth}</span>
        </div>
      ))}
    </div>
  );
}

export default HealthSummary;