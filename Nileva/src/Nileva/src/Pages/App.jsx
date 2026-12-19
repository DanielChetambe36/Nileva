import { useState } from "react";

import ProductCatalog
from "./pages/ProductCatalog";

import InventoryPage
from "./pages/InventoryPage";

function App() {

  const [inventory, setInventory] = useState([]);

  return (
    <div>

      <ProductCatalog
        inventory={inventory}
        setInventory={setInventory}
      />

      <hr />

      <InventoryPage
        inventory={inventory}
      />

    </div>
  );
}

export default App;