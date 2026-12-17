import React, { useState } from "react";
import "./NewArrivals.css";

const NewArrivalsPage = () => {

  const [filter, setFilter] = useState("all");

  const products = [
    {
      id: 1,
      name: "iPhone 15 Pro",
      price: 1200,
      image: "/images/iphone15.jpg",
      brand: "Apple",
      isNew: true,
      inStock: true,
      tag: "Hot"
    },
    {
      id: 2,
      name: "Adidas Ultraboost",
      price: 180,
      image: "/images/adidas.jpg",
      brand: "Adidas",
      isNew: true,
      inStock: true,
      tag: "Trending"
    },
    {
      id: 3,
      name: "Smart Watch X",
      price: 250,
      image: "/images/watch.jpg",
      brand: "Xiaomi",
      isNew: true,
      inStock: false,
      tag: "Out of Stock"
    }
  ];

  const filteredProducts = products.filter(p => {
    if (filter === "inStock") return p.inStock;
    if (filter === "outStock") return !p.inStock;
    return true;
  });

  return (
    <div className="new-arrivals-page">

      {/* HEADER */}
      <div className="header">
        <h1>New Arrivals</h1>
        <p>Discover the latest products on TradePulse</p>
      </div>

      {/* FILTERS */}
      <div className="filters">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("inStock")}>In Stock</button>
        <button onClick={() => setFilter("outStock")}>Out of Stock</button>
      </div>

      {/* PRODUCTS GRID */}
      <div className="products-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">

            <img src={product.image} alt={product.name} />

            <div className="product-info">
              <h3>{product.name}</h3>
              <p>{product.brand}</p>
              <span>${product.price}</span>

              <div className="tags">
                {product.isNew && <span className="tag new">New</span>}
                {product.tag && <span className="tag special">{product.tag}</span>}
                {!product.inStock && <span className="tag out">Out of Stock</span>}
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default NewArrivalsPage