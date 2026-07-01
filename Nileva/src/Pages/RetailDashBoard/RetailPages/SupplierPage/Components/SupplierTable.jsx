import suppliers from "../../../../../data/suppliers";

function SupplierTable() {
  return (
    <div className="table-card">

      <h2>Supplier Directory</h2>

      <table>

        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Products</th>
            <th>Rating</th>
            <th>Delivery</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>

          {suppliers.map((supplier) => (

            <tr key={supplier.id}>

              <td>{supplier.name}</td>

              <td>{supplier.category}</td>

              <td>{supplier.products}</td>

              <td>{supplier.rating}</td>

              <td>{supplier.deliveryTime}</td>

              <td>{supplier.status}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default SupplierTable;