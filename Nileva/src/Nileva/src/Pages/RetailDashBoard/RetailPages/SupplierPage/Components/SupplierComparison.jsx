function SupplierComparison() {
  return (
    <div className="table-card">

      <h2>Supplier Comparison</h2>

      <table>

        <thead>
          <tr>
            <th>Metric</th>
            <th>ABC Foods</th>
            <th>Fresh Farm</th>
          </tr>
        </thead>

        <tbody>

          <tr>
            <td>Rating</td>
            <td>4.8</td>
            <td>4.6</td>
          </tr>

          <tr>
            <td>Delivery</td>
            <td>2 Days</td>
            <td>1 Day</td>
          </tr>

        </tbody>

      </table>

    </div>
  );
}

export default SupplierComparison;