import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Categories.css";
import categories from "../../data/categories";

const CategoriesPage = () => {

  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const filteredCategories = categories.filter(cat =>
    cat.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="categories-page">

      {/* HEADER */}
      <div className="categories-header">
        <h1>Browse Categories</h1>
        <p>Explore products across all categories in TradePulse</p>

        <input
          type="text"
          placeholder="Search categories..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* GRID */}
      <div className="categories-grid">
        {filteredCategories.map(cat => (
          <div key={cat.id} className="category-card" onClick={() =>navigate("/catalog")}>

            <img src={cat.image} alt={cat.name} />

            <div className="category-info">
              <h2>{cat.name}</h2>
              <p>{cat.description}</p>

              <span>{cat.productCount} Products</span>

              <div className="category-tags">
                {cat.trending && <span className="tag trending">Trending</span>}
                {cat.discount && <span className="tag discount">Discount</span>}
                {cat.new && <span className="tag new">New</span>}
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default CategoriesPage