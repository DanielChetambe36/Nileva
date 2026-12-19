// InventoryPage.jsx

import { useState } from "react";

import inventoryData from "../../../../data/inventoryData";
import suppliers1 from "../../../../data/Suppliers1";
import history from "../../../../data/history";

import InventorySummary from "./InventoryFiles/InventorySummary";
import InventoryFilters from "./InventoryFiles/InventoryFilters";
import InventoryTable from "./InventoryFiles/InventoryTable";
import InventoryAlerts from "./InventoryFiles/InventoryAlerts";
import InventoryAnalytics from "./InventoryFiles/InventoryAnalytics";
import InventoryDrawer from "./InventoryFiles/InventoryDrawer";

import "./InventoryPage.css";

function InventoryPage() {

  const [products, setProducts] = useState(inventoryData);

  const [selectedProduct, setSelectedProduct] =
    useState(null);

  const [search, setSearch] = useState("");

  const filteredProducts =
    products.filter(product =>
      product.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  const handleSave = (updatedProduct) => {

    const updated = {
        ...selectedProduct,
        ...updatedProduct,
    };

    setProducts(products =>
        products.map(product =>
            product.id === updated.id
                ? updated
                : product
        )
    );

    setSelectedProduct(updated);

};

const handleRestock = (product) => {

    alert(`Restocking ${product.name}`);

};

const suppliers = [suppliers1];

    const stockHistory = [history];

  return (
    <div className="container">

      <h1>Inventory Management</h1>

      <InventorySummary products={products} />

      <InventoryFilters
        search={search}
        setSearch={setSearch}
      />

      <InventoryTable
        products={filteredProducts}
        onView={setSelectedProduct}
      />

      <InventoryAlerts products={products} />

      <InventoryAnalytics products={products} />

      {selectedProduct && (
        <InventoryDrawer
            product={selectedProduct}
            suppliers={suppliers}
            history={stockHistory}
            onClose={() => setSelectedProduct(null)}
            onSave={handleSave}
            onRestock={handleRestock}
        />
      )}

    </div>
  );
}

export default InventoryPage;