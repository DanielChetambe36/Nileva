// InventoryAlerts.jsx

function InventoryAlerts({ products }) {

  const lowStock =
    products.filter(
      p => p.quantity <= p.reorderLevel
    );

  return (
    <div className="alerts">

      <h2>Inventory Alerts</h2>

      {lowStock.map(product => (

        <div
          key={product.id}
          className="alert-card"
        >
          {product.name} is low on stock
        </div>

      ))}

    </div>
  );
}

export default InventoryAlerts;