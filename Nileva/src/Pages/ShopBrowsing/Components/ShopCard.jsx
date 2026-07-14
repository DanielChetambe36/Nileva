import React from "react";
import { Link } from "react-router-dom";
import "./ShopCard.css";

const ShopCard = ({ shop }) => {
  return (
    <article className="shop-card">

      {/* Banner */}
      <div
        className="shop-banner"
        style={{
          backgroundImage: `url(${shop.banner})`,
        }}
      >
        <span className="verified-badge">
          ✔ Verified
        </span>

        {shop.offer && (
          <span className="offer-badge">
            🔥 {shop.offer}
          </span>
        )}
      </div>

      {/* Content */}

      <div className="shop-content">

        {/* Header */}

        <div className="shop-header">

          <img
            src={shop.logo}
            alt={shop.name}
            className="shop-logo"
          />

          <div className="shop-info">

            <h3>{shop.name}</h3>

            <p>{shop.category}</p>

            <div className="rating-row">

              <span>⭐ {shop.rating}</span>

              <span>({shop.reviews} Reviews)</span>

            </div>

          </div>

        </div>

        {/* Location */}

        <div className="location-row">

          <span>📍 {shop.location}</span>

          <span>{shop.distance}</span>

        </div>

        {/* Status */}

        <div className="status-row">

          <span className={shop.open ? "open" : "closed"}>
            {shop.open ? "🟢 Open Now" : "🔴 Closed"}
          </span>

          <span>🚚 {shop.delivery}</span>

        </div>

        {/* Stats */}

        <div className="stats-grid">

          <div>
            <strong>{shop.products}</strong>
            <small>Products</small>
          </div>

          <div>
            <strong>{shop.followers}</strong>
            <small>Followers</small>
          </div>

          <div>
            <strong>{shop.orders}</strong>
            <small>Orders</small>
          </div>

          <div>
            <strong>{shop.years}</strong>
            <small>Years</small>
          </div>

        </div>

        {/* Tags */}

        <div className="shop-tags">

          {shop.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}

        </div>

        {/* Product Preview */}

        <div className="product-preview">

          <h4>Popular Products</h4>

          <div className="preview-items">

            {shop.previewProducts.map((product) => (

              <div className="preview-item" key={product.id}>

                <img
                  src={product.image}
                  alt={product.name}
                />

                <span>{product.name}</span>

              </div>

            ))}

          </div>

        </div>

        {/* Footer */}

        <div className="shop-footer">

          <div className="price-level">

            <span>Price</span>

            <strong>{shop.priceLevel}</strong>

          </div>

          <div className="cta-buttons">

            <button className="follow-btn">
              ❤ Follow
            </button>

            <Link
              to={`/browseShop/${shop.id}`}
              className="browse-btn"
            >
              Browse Shop
            </Link>

          </div>

        </div>

      </div>

    </article>
  );
};

export default ShopCard;