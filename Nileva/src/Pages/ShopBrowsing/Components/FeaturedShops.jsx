import React from "react";
import "./FeaturedShops.css";

const FeaturedShops = ({ shops }) => {
  return (
    <section className="featured-shops">

      <div className="section-header">
        <div>
          <h2>⭐ Featured Shops</h2>
          <p>Trusted retailers recommended for you</p>
        </div>

        <button className="view-all-btn">
          View All
        </button>
      </div>

      <div className="featured-scroll">

        {shops.map((shop) => (
          <div className="featured-card" key={shop.id}>

            <div
              className="featured-banner"
              style={{
                backgroundImage: `url(${shop.banner})`,
              }}
            >
              <span className="featured-badge">
                Featured
              </span>
            </div>

            <div className="featured-content">

              <img
                src={shop.logo}
                alt={shop.name}
                className="featured-logo"
              />

              <h3>{shop.name}</h3>

              <p className="category">
                {shop.category}
              </p>

              <div className="shop-meta">

                <span>
                  ⭐ {shop.rating}
                </span>

                <span>
                  📍 {shop.distance}
                </span>

              </div>

              <div className="featured-actions">

                <button className="browse-btn">
                  Browse Shop
                </button>

                <button className="details-btn">
                  Details
                </button>

              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
};

export default FeaturedShops;