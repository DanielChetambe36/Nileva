function InventoryCard({ item }) {
  return (
    <div className="inventory-card">

      <img
        src={item.image}
        alt={item.name}
      />

      <h3>{item.name}</h3>

      <p>Price: KES {item.sellingPrice}</p>

      <p>Stock: {item.quantity}</p>

      <p>{item.brand}</p>

    </div>
  );
}

export default InventoryCard;