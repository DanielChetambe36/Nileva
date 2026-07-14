import React from "react";
import ShopCard from "./ShopCard";
import "./ShopGrid.css";

const ShopGrid = ({ shops = [] }) => {
  if (!shops.length) {
    return (
      <div className="shop-grid-empty">

        <div className="empty-icon">
          🏪
        </div>

        <h2>No Shops Found</h2>

        <p>
          We couldn't find any shops matching your search or filters.
          Try changing your search terms or clearing some filters.
        </p>

        <button className="reset-search-btn">
          Clear Filters
        </button>

      </div>
    );
  }

  return (
    <div className="shop-grid">

      {shops.map((shop) => (
        <ShopCard
          key={shop.id}
          shop={shop}
        />
      ))}

    </div>
  );
};

export default ShopGrid;