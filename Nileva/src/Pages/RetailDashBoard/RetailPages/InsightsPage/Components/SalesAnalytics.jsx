import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";

const salesData = [
  { day: "Mon", sales: 15000 },
  { day: "Tue", sales: 22000 },
  { day: "Wed", sales: 18000 },
  { day: "Thu", sales: 26000 },
  { day: "Fri", sales: 35000 },
  { day: "Sat", sales: 41000 },
  { day: "Sun", sales: 39000 }
];

function SalesAnalytics() {
  return (
    <div className="card">
      <h2>Sales Trend</h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={salesData}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="day" />
          <YAxis />

          <Tooltip />

          <Line
            dataKey="sales"
            stroke="#2563eb"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SalesAnalytics;