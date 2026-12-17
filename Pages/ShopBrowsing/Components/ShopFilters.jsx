import React, { useState } from "react";
import "./ShopFilters.css";

const ShopFilters = () => {
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [openNow, setOpenNow] = useState(false);
  const [deliveryOnly, setDeliveryOnly] = useState(false);

  return (
    <section className="shop-filters">

      <div className="filter-row">

        <select>
          <option>All Categories</option>
          <option>Supermarket</option>
          <option>Wholesale</option>
          <option>Pharmacy</option>
          <option>Electronics</option>
          <option>Fashion</option>
          <option>Hardware</option>
          <option>Beauty</option>
        </select>

        <select>
          <option>Distance</option>
          <option>Within 1 km</option>
          <option>Within 3 km</option>
          <option>Within 5 km</option>
          <option>Within 10 km</option>
        </select>

        <select>
          <option>Minimum Rating</option>
          <option>⭐ 5.0</option>
          <option>⭐ 4.5+</option>
          <option>⭐ 4.0+</option>
          <option>⭐ 3.5+</option>
        </select>

        <select>
          <option>Price Level</option>
          <option>$ Budget</option>
          <option>$$ Moderate</option>
          <option>$$$ Premium</option>
        </select>

        <select>
          <option>Sort By</option>
          <option>Nearest</option>
          <option>Highest Rated</option>
          <option>Most Popular</option>
          <option>Newest</option>
          <option>Most Products</option>
        </select>

      </div>

      <div className="quick-filters">

        <button
          className={verifiedOnly ? "chip active" : "chip"}
          onClick={() => setVerifiedOnly(!verifiedOnly)}
        >
          ✔ Verified
        </button>

        <button
          className={openNow ? "chip active" : "chip"}
          onClick={() => setOpenNow(!openNow)}
        >
          🟢 Open Now
        </button>

        <button
          className={deliveryOnly ? "chip active" : "chip"}
          onClick={() => setDeliveryOnly(!deliveryOnly)}
        >
          🚚 Delivery
        </button>

        <button className="chip">
          🔥 Offers
        </button>

        <button className="chip">
          ⭐ Top Rated
        </button>

        <button className="chip">
          🆕 New Shops
        </button>

        <button className="chip">
          ❤️ Favorites
        </button>

      </div>

    </section>
  );
};

export default ShopFilters;