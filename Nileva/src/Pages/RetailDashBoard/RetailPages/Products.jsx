import { useState } from "react";
import products from "../../../data/products";

import ProductCard1 from "../../../Components/Cards/ProductCard1.jsx";
import AddInventoryModal from "../../../Components/Modals/InventoryModal/AddInventoryModal.jsx";
import ProductDetailsModal from "../../../Components/Modals/ProductDetailsModal/ProductDetailsModal.jsx";
import BulkLoadModal from "../../../Components/Modals/BulkLoadModal/BulkOrderModal.jsx";

function ProductCatalog({
  setInventory
}) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [selectedCondition, setSelectedCondition] = useState("Brand New");
  const [shoppingTier, setShoppingTier] = useState("economy");
  const [status, setStatus] = useState("Verified");
  const [bulkModalOpen, setBulkModalOpen] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 9;
  const lastIndex = currentPage * productsPerPage;
  const firstIndex = lastIndex - productsPerPage;
  const totalPages = Math.ceil(products.length / productsPerPage);

  const [selectedProduct,setSelectedProduct] = useState(null); 

  const [selectedProducts, setSelectedProducts] = useState([]);  

  const [viewProduct, setViewProduct] = useState(null);


  const categories = ["All", ...new Set(products.map(p => p.category))];
  const brands = ["All", ...new Set(products.map(p => p.brand))];
  const conditions = ["Brand New", ...new Set(products.map(p=> p.condition))];
  const tiers = ["economy", ...new Set(products.map(p => p.tier))];  
  const statuses = ["Verified", ...new Set(products.map(p => p.status))];  

   const filteredProducts = products.filter(product => {
      return (
        (selectedCategory === "All" ||
          product.category === selectedCategory) &&
          (selectedCondition === "all" ||
            product.condition === selectedCondition) &&
        (selectedBrand === "All" ||
          product.brand === selectedBrand) &&
          (shoppingTier === "economy" || 
            product.tier === shoppingTier
          ) &&
        product.name.toLowerCase().includes(search.toLowerCase())
      );
    });

    const currentProducts = filteredProducts.slice(firstIndex,lastIndex);

    const toggleProduct = (product) => {

    const exists = selectedProducts.find(p => p.id === product.id);
        if (exists) {setSelectedProducts(prev => prev.filter(p => p.id !== product.id))
        } else {setSelectedProducts(prev => [...prev, product]);}};
  return (
    <div className="container">
      <div>
          <h1>Product Catalog Management</h1>
              <input className="selection" placeholder="Search Product..." value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />

              <button className="bulk-load-btn"
                onClick={() =>
                  setBulkModalOpen(true)
                }
              >
                Bulk Load ({selectedProducts.length})
              </button>
              <div className="options">
              <label>Categories:</label>
              <select className="selection" value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map((category, index) => (
                  <option key={index}>{category}</option>
                ))}
              </select>
              
              <label>Brands:</label>
              <select className="selection"
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
              >
                {brands.map((brand, index) => (
                  <option  key ={index}>{brand}</option>
                ))}
              </select>

              <label>Condition:</label>
              <select className="selection"
                value={selectedCondition}
                onChange={(e) => setSelectedCondition(e.target.value)}
              >
                {conditions.map((condition, index) => (
                   <option key={index}>{condition}</option>
                ))}
              </select>

              <label>Status:</label>
              <select className="selection"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                {statuses.map((status, index) => (
                  <option key={index}>{status}</option>
                ))}
              </select>

              <label>Tiers:</label>
              <select className="selection"
                value={shoppingTier}
                onChange={(e) => setShoppingTier(e.target.value)}
              >
                {tiers.map((tiers, index) => (
                   <option key={index}>{tiers}</option>
                ))}
              </select>
              </div>
          </div>

      <div className="products-grid">

        {currentProducts.map(product => (

          <ProductCard1
            key={product.id}
            product={product}
            selectedProducts={selectedProducts}
            onToggle={toggleProduct}
            onAdd={(product) => {
              setSelectedProduct(product);
            }}
            onView={(product) => {
              setViewProduct(product)
            }}
          />
        ))}

      </div>
      <div className="pagination">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                Previous
              </button>

              <span>
                Page {currentPage} of {totalPages}
              </span>

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                Next
              </button>
        </div>

       {
        selectedProduct && (
          <AddInventoryModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onSave={(inventoryItem) => {

              setInventory((prev) => [
                ...prev,
                inventoryItem
              ]);

            }}
          />
        )
      }

      {
        viewProduct && (
          <ProductDetailsModal
            product={viewProduct}
            onClose={() =>
              setViewProduct(null)
            }
          />
        )
      }

      {
        bulkModalOpen && (

          <BulkLoadModal
            selectedProducts={
              selectedProducts
            }
            onClose={() =>
              setBulkModalOpen(false)
            }
            onSave={(products) => {

              setInventory(prev => [
                ...prev,
                ...products
              ]);

            }}
          />

  )
}

    </div>
  );
}

export default ProductCatalog;