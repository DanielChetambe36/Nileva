const products = [
  {
    name: "Milk",
    sold: 1500
  },
  {
    name: "Bread",
    sold: 1300
  },
  {
    name: "Sugar",
    sold: 1200
  }
];

function ProductInsights() {
  return (
    <div className="card">
      <h2>Top Products</h2>

      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Units Sold</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p) => (
            <tr key={p.name}>
              <td>{p.name}</td>
              <td>{p.sold}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductInsights;