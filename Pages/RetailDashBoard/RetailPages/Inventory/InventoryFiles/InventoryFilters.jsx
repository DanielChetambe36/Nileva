// InventoryFilters.jsx

function InventoryFilters({
  search,
  setSearch
}) {
  return (
    <div className="inventory-filters">

      <input
        type="text"
        placeholder="Search product..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

    </div>
  );
}

export default InventoryFilters;