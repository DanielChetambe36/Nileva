// InventorySummary.jsx

function InventorySummary({ products }) {

  const totalProducts = products.length;

  const totalStock =
    products.reduce(
      (sum, p) => sum + p.quantity,
      0
    );

  const inventoryValue =
    products.reduce(
      (sum, p) =>
        sum + p.quantity * p.costPrice,
      0
    );

  const lowStock =
    products.filter(
      p => p.status === "Low Stock"
    ).length;

  return (
    <div className="summary-grid">

      <div className="summary-card">
        <h3>Total Products</h3>
        <p>{totalProducts}</p>
      </div>

      <div className="summary-card">
        <h3>Total Stock</h3>
        <p>{totalStock}</p>
      </div>

      <div className="summary-card">
        <h3>Inventory Value</h3>
        <p>KES {inventoryValue}</p>
      </div>

      <div className="summary-card">
        <h3>Low Stock</h3>
        <p>{lowStock}</p>
      </div>

    </div>
  );
}

export default InventorySummary;