function SupplierStats() {

  const stats = [
    {
      title: "Total Suppliers",
      value: 120
    },
    {
      title: "Active Suppliers",
      value: 95
    },
    {
      title: "Pending Deliveries",
      value: 34
    },
    {
      title: "Outstanding Payments",
      value: "KES 560K"
    }
  ];

  return (
    <div className="stats-grid">

      {stats.map((stat, index) => (
        <div key={index} className="stat-card">

          <h3>{stat.value}</h3>

          <p>{stat.title}</p>

        </div>
      ))}

    </div>
  );
}

export default SupplierStats;