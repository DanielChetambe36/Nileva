function MetricCard({
  title,
  value
}) {
  return (
    <div className="metric-card">

      <p>{title}</p>

      <h3>{value}</h3>

    </div>
  );
}

export default MetricCard;