import React, { useState } from "react";
import "./Brands.css";
import brands from "../../data/brands"

const BrandsPage = () => {

  const [selectedBrand, setSelectedBrand] = useState(null);
  const [search, setSearch] = useState("");

  const filteredBrands = brands.filter(b =>
    b.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="brands-page">

      {/* HEADER */}
      <div className="brands-header">
        <h1>Shop by Brands</h1>
        <p>Explore products from your favorite brands</p>

        <input
          type="text"
          placeholder="Search brands..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* BRAND LIST */}
      <div className="brands-grid">
        {filteredBrands.map(brand => (
          <div
            key={brand.id}
            className="brand-card"
            onClick={() => setSelectedBrand(brand)}
          >
            <img src={brand.logo} alt={brand.name} />
            <h2>{brand.name}</h2>
            <p>{brand.description}</p>
            <span>{brand.products.length} Products</span>
          </div>
        ))}
      </div>

      {/* PRODUCTS SECTION */}
      {selectedBrand && (
        <div className="brand-products">

          <h2>{selectedBrand.name} Products</h2>

          <div className="products-grid">
            {selectedBrand.products.map(product => (
              <div key={product.id} className="product-card">
                <img src={product.image} alt={product.name} />
                <h3>{product.name}</h3>
                <p>${product.price}</p>
              </div>
            ))}
          </div>

        </div>
      )}

    </div>
  );
};

export default BrandsPage