import React, { useState } from "react";
import "./ProductBrowsingPage.css";
import productsData from "../../data/productsData";

function ProductBrowsingPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [selectedRating, setSelectedRating] = useState(0);
  const [maxPrice, setMaxPrice] = useState(3000);
  const [searchTerm, setSearchTerm] = useState("");

  const categories = ["All", ...new Set(productsData.map(p => p.category))];
  const brands = ["All", ...new Set(productsData.map(p => p.brand))];

  const filteredProducts = productsData.filter(product => {
    return (
      (selectedCategory === "All" ||
        product.category === selectedCategory) &&
      (selectedBrand === "All" ||
        product.brand === selectedBrand) &&
      product.rating >= selectedRating &&
      product.price <= maxPrice &&
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const clearFilters = () => {
    setSelectedCategory("All");
    setSelectedBrand("All");
    setSelectedRating(0);
    setMaxPrice(3000);
    setSearchTerm("");
  };

  return (
    <div className="page-container">

      {/* Navbar */}
      <div className="navbar">
        <h1 className="logo">
          Trade<span>Pulse</span>
        </h1>

        <input
          type="text"
          placeholder="Search products..."
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="content-container">

        {/* Sidebar */}
        <div className="sidebar">

          <h2>Filters</h2>

          {/* Category */}
          <div className="filter-group">
            <label>Category</label>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map((category, index) => (
                <option key={index}>{category}</option>
              ))}
            </select>
          </div>

          {/* Brand */}
          <div className="filter-group">
            <label>Brand</label>

            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
            >
              {brands.map((brand, index) => (
                <option key={index}>{brand}</option>
              ))}
            </select>
          </div>

          {/* Rating */}
          <div className="filter-group">
            <label>Minimum Rating</label>

            <select
              value={selectedRating}
              onChange={(e) => setSelectedRating(Number(e.target.value))}
            >
              <option value={0}>All Ratings</option>
              <option value={3}>3 Stars & Above</option>
              <option value={4}>4 Stars & Above</option>
              <option value={5}>5 Stars</option>
            </select>
          </div>

          {/* Price */}
          <div className="filter-group">
            <label>Max Price: ${maxPrice}</label>

            <input
              type="range"
              min="100"
              max="3000"
              step="50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
          </div>

          <button className="clear-btn" onClick={clearFilters}>
            Clear Filters
          </button>
        </div>

        {/* Products */}
        <div className="products-section">

          <div className="products-header">
            <h2>Products ({filteredProducts.length})</h2>
          </div>

          <div className="products-grid">
            {filteredProducts.map(product => (
              <div className="product-card" key={product.id}>

                <img
                  src={product.image}
                  alt={product.name}
                  className="product-image"
                />

                <div className="product-info">

                  <h3>{product.name}</h3>

                  <p className="brand-name">{product.brand}</p>

                  <div className="rating">
                    {"⭐".repeat(product.rating)}
                  </div>

                  <div className="product-footer">

                    <span className="price">
                      ${product.price}
                    </span>

                    <button className="view-btn">
                      View
                    </button>

                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}

export default ProductBrowsingPage;