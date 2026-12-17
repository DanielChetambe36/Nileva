import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const data = [
  { name: "ABC", orders: 120 },
  { name: "Fresh", orders: 90 },
  { name: "Tech", orders: 150 }
];

function SupplierCharts() {
  return (
    <div className="chart-card">

      <h2>Purchase Volume</h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="orders" />
        </BarChart>
      </ResponsiveContainer>

    </div>
  );
}

export default SupplierCharts;