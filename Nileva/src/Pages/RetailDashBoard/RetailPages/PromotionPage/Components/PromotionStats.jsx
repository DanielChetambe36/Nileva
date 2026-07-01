function PromotionStats({ promotions }) {

  const active =
    promotions.filter(
      p => p.status === "Active"
    ).length;

  const scheduled =
    promotions.filter(
      p => p.status === "Scheduled"
    ).length;

  const revenue =
    promotions.reduce(
      (sum, p) => sum + p.revenue,
      0
    );

  return (
    <div className="stats-grid">

      <div className="stat-card">
        <h4>Active Promotions</h4>
        <h2>{active}</h2>
      </div>

      <div className="stat-card">
        <h4>Scheduled</h4>
        <h2>{scheduled}</h2>
      </div>

      <div className="stat-card">
        <h4>Total Revenue</h4>
        <h2>KES {revenue}</h2>
      </div>

    </div>
  );
}

export default PromotionStats;