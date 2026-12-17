import React, { useEffect, useState } from "react";
import "./TradePulseStore.css";

const products = [
  {
    id: 1,
    title: "Apple iPhone 15 Pro Max",
    category: "Phones",
    brand: "Apple",
    price: 1299,
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569",
  },
  {
    id: 2,
    title: "Samsung Galaxy S24 Ultra",
    category: "Phones",
    brand: "Samsung",
    price: 1150,
    rating: 4,
    image:
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf",
  },
  {
    id: 3,
    title: "MacBook Pro M3",
    category: "Laptops",
    brand: "Apple",
    price: 2400,
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1517336714739-489689fd1ca8",
  },
  {
    id: 4,
    title: "HP Pavilion Gaming Laptop",
    category: "Laptops",
    brand: "HP",
    price: 950,
    rating: 4,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
  },
  {
    id: 5,
    title: "Sony WH-1000XM5 Headphones",
    category: "Accessories",
    brand: "Sony",
    price: 350,
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
  },
  {
    id: 6,
    title: "Apple Watch Ultra",
    category: "Wearables",
    brand: "Apple",
    price: 799,
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12",
  },
];

function TradePulseStore() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [sortBy, setSortBy] = useState("popular");
  const [filtered, setFiltered] = useState(products);

  const categories = ["All", ...new Set(products.map(p => p.category))];
  const brands = ["All", ...new Set(products.map(p => p.brand))];

  const filteredProducts = products.filter(product => {
    return (
      (selectedCategory === "All" ||
        product.category === selectedCategory) &&
      (selectedBrand === "All" ||
        product.brand === selectedBrand) &&
      product.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

   useEffect(() => {
    let list = [...products]

    if(sortBy === "price-asc") list.sort((a,b) => a.price-b.price);
    if (sortBy === "price-desc") list.sort((a,b)=>b.price-a.price);
    if (sortBy === "rating") list.sort((a,b)=>b.rating-a.rating);
    setFiltered(list);
  }, [sortBy]);

  return (
    <div className="store-container">

      {/* TOP NAVBAR */}
      <header className="navbar">

        <div className="logo">
          Trade<span>Pulse</span>
        </div>

        <div className="search-bar">

          <input
            type="text"
            placeholder="Search TradePulse products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <button>Search</button>

        </div>

        <div className="nav-links">
          <p>Hello, User</p>
          <p>Orders</p>
          <p>Cart 🛒</p>
        </div>

      </header>

      {/* SECOND NAVBAR */}
      <div className="sub-navbar">
        <p>All</p>
        <p>Today's Deals</p>
        <p>Electronics</p>
        <p>Fashion</p>
        <p>Computers</p>
        <p>Gaming</p>
        <p>Accessories</p>
      </div>

      {/* MAIN CONTENT */}
      <div className="main-content">

        {/* FILTER SIDEBAR */}
        <aside className="sidebar">

          <h2>Filters</h2>

          <div className="filter-section">
            <h3>Category</h3>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map((category, index) => (
                <option key={index}>{category}</option>
              ))}
            </select>
          </div>

          <div className="filter-section">
            <h3>Brand</h3>

            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
            >
              {brands.map((brand, index) => (
                <option key={index}>{brand}</option>
              ))}
            </select>
          </div>

          <label id="label1">Price (max): <span id="priceValue">KES 50000</span></label>
          <div className="range-input">
            <input id="priceRange" type="range" min="100" max="50000" value="50000"/>
          </div>

          <button
            className="clear-btn"
            onClick={() => {
              setSelectedCategory("All");
              setSelectedBrand("All");
              setSearchTerm("");
            }}
          >
            Clear Filters
          </button>

        </aside>

        {/* PRODUCTS */}
        <section className="products-section">
          <div className="results">
           <div id="div20">
              <div id="div21">Showing</div>
              <div className="muted">{filteredProducts.length + ' results'}</div>
            </div>
          <div id="div10">
            <label for="sortSelect" id="label3">Sort By</label>
            <select id="sortSelect"  onChange={(e)=>setSortBy(e.target.value)}>
              <option value="popular">Popularity</option>
              <option value="new">New arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Rating</option>
            </select>
          </div>
          </div>

          <div className="products-grid">

            {filteredProducts.map(product => (

              <div className="product-card" key={product.id}>

                <img
                  src={product.image}
                  alt={product.title}
                  className="product-image"
                />

                <div className="product-details">

                  <h3>{product.title}</h3>

                  <div className="rating">
                    {"⭐".repeat(product.rating)}
                  </div>

                  <p className="brand">
                    Brand: {product.brand}
                  </p>

                  <h2 className="price">
                    ${product.price}
                  </h2>

                  <button className="cart-btn">
                    Add to Cart
                  </button>

                </div>

              </div>

            ))}

          </div>

        </section>

      </div>

    </div>
  );
}

export default TradePulseStore