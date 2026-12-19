import InventoryCard from
"../../Components/Cards/InventoryCard";

function InventoryPage({
  inventory
}) {

  return (
    <div>

      <h1>My Inventory</h1>

      <div className="inventory-grid">

        {inventory.map((item, index) => (

          <InventoryCard
            key={index}
            item={item}
          />

        ))}

      </div>

    </div>
  );
}

export default InventoryPage;