import React, { useState } from "react";
import CountDown from "../../Components/Component/CountDown/CountDown.jsx";
import QuickViewModal1 from "../../Components/Modals/QuickView/QuickViewModal1.jsx";
import DealsPage from "../Deals/DealsPage.jsx";
import items from "../../data/products.js";
import PulseCard from "../../Components/Cards/PulseCard.jsx";
import Footer1 from "../../Components/Component/Footer/Footer1.jsx";
import reviews from "../../data/reviews.js";
import { useNavigate } from "react-router-dom";

import "./ShopPage.css"
const ShopPage = () => {

  const navigate = useNavigate();

  const [products] = useState(items);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 4;

  const lastIndex = currentPage * productsPerPage;
  const firstIndex = lastIndex - productsPerPage;


    const totalPages = Math.ceil(
      products.length / productsPerPage
    );

  const displayedCount = Math.min(currentPage * productsPerPage, products.length);  
   const categories = ["All", ...new Set(products.map(p => p.category))];
  
  const filteredProducts = items.filter(product => {
    return (
      (category === "All" ||
        product.category === category) &&
      product.name.toLowerCase().includes(search.toLowerCase())
    );
  });

   const currentProducts = filteredProducts.slice(
      firstIndex,
      lastIndex
    );

   const renderStars = (rating) => {
    return "⭐".repeat(rating);
  };

  return (
      <div className="container">
      <header className="header" role="banner" aria-label="Shop header">
        <div className="shop-profile" aria-hidden="false">
          <div className="shop-avatar" aria-hidden="true">ES</div>
          <div className="shop-title">
            <h1 id="shopName" className="muted">Example Shop — Electronics & Accessories</h1>
            <div className="shop-meta">
              <div><span className="badge">Verified</span></div>
              <div aria-label="rating">⭐ 4.7</div>
              <div className="muted">• Open now · Closes 21:00</div>
            </div>
          </div>
        </div>

        <nav aria-label="shop utilities" class="header-actions">
          <div className="search-wrap" role="search" aria-label="Search products">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 21l-4.35-4.35" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="11" cy="11" r="6" stroke="#0f172a" stroke-width="1.6"/></svg>
            <input id="searchInput" placeholder="Search products, brands…" aria-label="Search products"  onChange={(e)=>setSearch(e.target.value)}/>
          </div>

          <button className="icon-btn" title="Chat with seller" id="chatBtn" aria-label="Chat with seller" style={{background:"#0f172a"}}>
            💬
          </button>

          <button className="icon-btn" title="Other services" id="otherServices" aria-haspopup="true" aria-expanded="false" style={{background:"#0f172a"}}>⋯</button>
        </nav>
      </header>

      
          <div className="categories" role="navigation" aria-label="shop categories" id="categories">
             {categories.map(cat => (
          <button 
            key={cat}
            className={category === cat ? "active" : ""}
            onClick={()=>setCategory(cat)}
            id="cat"
          >
            {cat}
          </button>
        ))}
          </div>

        <section className="hero" aria-labelledby="heroTitle">
            <div className="hero-left">
              <p className="promo">Free delivery on orders over KES 2,000 • 30-day returns</p>
              <h2 id="heroTitle">Big Week — Up to 40% off selected electronics</h2>
              <p>Grab exclusive deals curated by Example Shop. Fast delivery and warranty on all items.</p>

              <div className="cta-row">
                <button className="btn" id="shopFavoriteBtn">💖 Follow Shop</button>
                <button className="btn ghost" id="visitStoreBtn">Visit Storefront</button>
                <button className="btn" id="viewDealsBtn">View Today's Deals</button>
              </div>

              <div className="hero-badges">
                <span>⭐ Top-rated seller</span>
                <span>🚚 Fast dispatch</span>
                <span>🔒 Secure payments</span>
              </div>
            </div>

            <div className="hero1-right" aria-hidden="true">
              <div id="div2">
                <div id="div3">
                  <div id="div4">40%</div>
                  <div>
                    <div id="div5">Flash Sale</div>
                    <div id="div6">Limited units left</div>
                  </div>
                </div>
                <div id="div7">
                  <div id="div8">Ends in: <CountDown/></div>
                  <div id="countdown" ><span><CountDown/></span></div>
                </div>
              </div>
            </div>
         </section>

         <main className="main" role="main">

            <aside aria-label="Filters and shop info">
              <h3>Shop Overview</h3>
              <p className="muted">Short description: Electronics shop with 10+ years experience. Warranty on selected items. Payment: M-Pesa, Cards.</p>

              <div className="shop-details" aria-labelledby="policiesTitle">
                <h4 id="policiesTitle">Policies & Info</h4>
                <div className="grid-2">
                  <div>
                    <strong>Return</strong>
                    <div className="muted">30 days</div>
                  </div>
                  <div>
                    <strong>Delivery</strong>
                    <div className="muted">Same day / Next day</div>
                  </div>
                </div>
              </div>

              <hr/>

              <div className="filter-group" aria-labelledby="filtersTitle">
                <h3 id="filtersTitle">Filters</h3>

                <label id="label1">Price (max): <span id="priceValue">KES 50000</span></label>
                <div className="range-input">
                  <input id="priceRange" type="range" min="100" max="50000" value="50000"/>
                </div>

                <div id="div9">
                  <label for="ratingFilter" id="label2">Min Rating</label>
                  <select id="ratingFilter">
                    <option value="0">Any</option>
                    <option value="4">4 stars & up</option>
                    <option value="4.5">4.5 & up</option>
                  </select>
                </div>

                <div id="div10">
                  <label for="sortSelect" id="label3">Sort By</label>
                  <select id="sortSelect">
                    <option value="popular">Popularity</option>
                    <option value="new">New arrivals</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Rating</option>
                  </select>
                </div>

                <div id="div11">
                  <button id="clearFilters" className="small-btn">Clear</button>
                  <button id="applyFilters" className="small-btn">Apply</button>
                </div>
              </div>

              <hr/>

              <div className="filter-group">
                <h3>Loyalty</h3>
                <div id="div12">
                  <div id="div13">
                    <div id="div14">Gold Member</div>
                    <div className="muted">240 pts</div>
                  </div>
                  <div id="div15">
                    <div id="loyaltyBar"></div>
                  </div>
                  <div id="div16">Spend KES 5,000 more to next tier</div>
                </div>
              </div>

              <div className="filter-group">
                <h3>Promo Code</h3>
                <div id="div17">
                  <input id="promoInput" placeholder="Enter code" />
                  <button id="applyPromo" class="small-btn">Apply</button>
                </div>
                <div id="promoMessage"></div>
              </div>

              <hr/>

              <div className="filter-group">
                <h3>Contact</h3>
                <div id="div18">
                  <a href="tel:+254700000000" class="small-btn">📞 Call Shop</a>
                  <a href="https://wa.me/254700000000" target="_blank" rel="noopener" class="small-btn">💬 WhatsApp</a>
                  <a id="viewMap" href="https://www.google.com/maps', '_blank', 'noopener" className="small-btn">📍 View on map</a>
                </div>
              </div>
            </aside>

            <section>
              <div id="div20">
              <div id="div21">Showing</div>
              <div className="muted">{displayedCount} / {products.length + ' results'}</div>
            </div>

              <div className="products" aria-live="polite" aria-label="Products list">
                {currentProducts.map((item) => (
                  <PulseCard
                    key={item.id}
                    image={item.image}
                    brand={item.brand}
                    rate={item.rating}
                    price={item.price}
                    description={item.description}
                    discount={item.discount}
                    condition={item.condition}
                    name={item.name}
                    item={item}
                  />
               ))}
              </div>

              <div className="pagination">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                Previous
              </button>

              <span>
                Page {currentPage} of {totalPages}
              </span>

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                Next
              </button>
            </div>
            </section>
          </main>

           <nav className="floating-nav" aria-label="Quick shop navigation">
            <a href="#shopName">Overview</a>
            <a href="#filtersTitle">Filters</a>
            <a href="#heroTitle">Promotions</a>
            <a href="#policiesTitle">Policies</a>
          </nav>

     <button className="cart-cta" aria-label="Open cart" onClick={() => navigate("/cart")}>
      <div>🛒 Cart</div>
      <div className="cart-count" id="cartCount"> {0}</div>
    </button>
    <div className="muted"><h1>Example - Shop Deals</h1></div>
    <DealsPage/>
    <div className="muted" style={{fontSize:"20px"}}>Customers Reviews</div>
    <div className="reviews-grid">
            {reviews.map((review) => (
              <div key={review.id} className="review-card">

                <div className="review-top">
                  <h4>{review.name}</h4>
                  <span>{renderStars(review.rating)}</span>
                </div>

                <p>{review.comment}</p>
              </div>
            ))}
          </div>
    <Footer1/>
      </div>
  );
};

export default ShopPage