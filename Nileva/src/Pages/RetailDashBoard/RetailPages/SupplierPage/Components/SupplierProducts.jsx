function SupplierProducts() {
  return (
    <div className="table-card">

      <h2>Supplier Products</h2>

      <table>

        <thead>
          <tr>
            <th>Product</th>
            <th>Stock</th>
            <th>Price</th>
            <th>MOQ</th>
          </tr>
        </thead>

        <tbody>

          <tr>
            <td>Sugar 2kg</td>
            <td>500</td>
            <td>KES 180</td>
            <td>10</td>
          </tr>

          <tr>
            <td>Rice 5kg</td>
            <td>200</td>
            <td>KES 550</td>
            <td>5</td>
          </tr>

        </tbody>

      </table>

    </div>
  );
}

export default SupplierProducts;