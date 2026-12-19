import React, { useState } from "react";
import "./TopRated.css";
import products from "../../data/products";

const TopRatedPage = () => {
  const [sortType, setSortType] = useState("score");

  const calculateScore = (p) => {
    return (p.rating * 0.6) + (Math.log(p.reviews) * 0.3) + (p.sales * 0.0001);
  };

  const sortedProducts = [...products].sort((a, b) => {
    if (sortType === "rating") return b.rating - a.rating;
    if (sortType === "reviews") return b.reviews - a.reviews;
    return calculateScore(b) - calculateScore(a);
  });

  // ⭐ star renderer
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);

    for (let i = 0; i < 5; i++) {
      stars.push(
        <span key={i}>
          {i < fullStars ? "⭐" : "☆"}
        </span>
      );
    }
    return stars;
  };

  return (
    <div className="top-rated-page">

      {/* HEADER */}
      <div className="header">
        <h1>🏆 Top Rated Products</h1>
        <p>Trusted by customers based on ratings & reviews</p>
      </div>

      {/* SORT */}
      <div className="sort">
        <button
          className={sortType === "score" ? "active" : ""}
          onClick={() => setSortType("score")}
        >
          Best Overall
        </button>

        <button
          className={sortType === "rating" ? "active" : ""}
          onClick={() => setSortType("rating")}
        >
          Highest Rating
        </button>

        <button
          className={sortType === "reviews" ? "active" : ""}
          onClick={() => setSortType("reviews")}
        >
          Most Reviewed
        </button>
      </div>

      {/* GRID */}
      <div className="products-grid">
        {sortedProducts.map((product, index) => (
          <div key={product.id} className="product-card">

            {/* 🏆 RANK BADGE */}
            <div className={`rank-badge rank-${index}`}>
              #{index + 1}
            </div>

            <img src={product.image} alt={product.name} />

            <div className="info">
              <h3>{product.name}</h3>
              <p className="brand">{product.brand}</p>

              <span className="price">${product.price}</span>

              {/* ⭐ Stars */}
              <div className="stars">
                {renderStars(product.rating)}
                <span className="rating-number">{product.rating}</span>
              </div>

              {/* 📊 Rating Bar */}
              <div className="rating-bar">
                <div
                  className="fill"
                  style={{ width: `${(product.rating / 5) * 100}%` }}
                ></div>
              </div>

              <div className="reviews">
                {product.reviews} reviews
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default TopRatedPage