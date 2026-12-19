// InventoryTable.jsx

function InventoryTable({
  products,
  onView
}) {

  return (
    <table className="inventory-table">

      <thead>
        <tr>
          <th>Image</th>
          <th>SKU</th>
          <th>Name</th>
          <th>Qty</th>
          <th>Cost</th>
          <th>Sell</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>

        {products.map(product => (

          <tr key={product.id}>

            <td>
              <img
                src={product.image}
                alt={product.name}
                width="50"
              />
            </td>

            <td>{product.sku}</td>

            <td>{product.name}</td>

            <td>{product.quantity}</td>

            <td>
              KES {product.costPrice}
            </td>

            <td>
              KES {product.sellingPrice}
            </td>

            <td>{product.status}</td>

            <td>
              <button
                onClick={() =>
                  onView(product)
                }
              >
                View
              </button>
            </td>

          </tr>

        ))}

      </tbody>

    </table>
  );
}

export default InventoryTable;