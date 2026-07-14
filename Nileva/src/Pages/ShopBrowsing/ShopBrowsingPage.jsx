import React, { useState } from "react";
import "./ShopBrowsingPage.css";

import ShopSearchBar from "./Components/ShopSearchBar";
import ShopFilters from "./Components/ShopFilters";
import FeaturedShops from "./Components/FeaturedShops";
import ShopGrid from "./Components/ShopGrid";

import shops from "../../data/shopBrowsing";

const ShopBrowsingPage = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredShops = shops.filter((shop) => {
    const value = searchTerm.toLowerCase();

    return (
      shop.name.toLowerCase().includes(value) ||
      shop.location.toLowerCase().includes(value) ||
      shop.category.toLowerCase().includes(value)
    );
  });

  return (
    <div className="shopBrowsingPage">

      {/* Hero */}
      <section className="shopsHero">

        <div className="heroContent">
          <h1>Browse Trusted Retail Stores</h1>

          <p>
            Discover nearby supermarkets, wholesalers, pharmacies,
            electronics stores and more. Compare ratings, delivery,
            prices and browse thousands of products.
          </p>

          <ShopSearchBar
            value={searchTerm}
            onChange={setSearchTerm}
          />
        </div>

      </section>

      {/* Filters */}

      <ShopFilters />

      {/* Featured Shops */}

      <FeaturedShops shops={shops.slice(0,5)} />

      {/* Grid */}

      <section className="shopSection">

        <div className="sectionHeader">

          <h2>Nearby Shops</h2>

          <span>{filteredShops.length} Stores Found</span>

        </div>

        <ShopGrid shops={filteredShops} />

      </section>

    </div>
  );
};

export default ShopBrowsingPage;