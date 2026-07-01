import React, { useState, useEffect } from "react";
import CountDown from "../../Components/Component/CountDown/CountDown.jsx";
import QuickViewModal1 from "../../Components/Modals/QuickView/QuickViewModal1.jsx";
import productsData1 from "../../data/productsData1.js";

import "./ShopPage.css"
const ShopPage = () => {

  const [products] = useState(productsData1);
  const [filtered, setFiltered] = useState(productsData1);
  const [cart, setCart] = useState({});
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [priceMax, setPriceMax] = useState(50000);
  const [ratingFilter, setRatingFilter] = useState(0);
  const [sortBy, setSortBy] = useState("popular");
  
  useEffect(() => {
    let list = [...products];

    if (category !== "All") {
      list = list.filter(p => p.category === category);
    }


    if (search) {
      list = list.filter(p =>
        (p.title + p.desc).toLowerCase().includes(search.toLowerCase())
      );
    }

    list = list.filter(p => p.price <= priceMax);

    if (ratingFilter > 0) {
      list = list.filter(p => p.rating >= ratingFilter);
    }

    if (sortBy === "price-asc") list.sort((a,b)=>a.price-b.price);
    if (sortBy === "price-desc") list.sort((a,b)=>b.price-a.price);
    if (sortBy === "rating") list.sort((a,b)=>b.rating-a.rating);
   
    setFiltered(list);

  }, [search, category, priceMax, ratingFilter, sortBy, products]);


  // ADD TO CART
  const addToCart = (product) => {
    if (product.stock === 0) return;

    setCart(prev => ({
      ...prev,
      [product.id]: (prev[product.id] || 0) + 1
    }));
  };

  const cartCount = Object.values(cart).reduce((a,b)=>a+b,0);

  const formatNumber = (n) =>{ return n.toLocaleString('en-KE'); }

  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleQuickView = (product) => {
    setSelectedProduct(product);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setSelectedProduct(null);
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

       <div className="container" id="div1">
          <div className="categories" role="navigation" aria-label="shop categories" id="categories">
             {["All","Phones","Audio","Computing","Accessories","Gaming","Electronics","Fashion","Groceries"].map(cat => (
          <button 
            key={cat}
            className={category === cat ? "active" : ""}
            onClick={()=>setCategory(cat)
            }
            id="cat"
          >
            {cat}
          </button>
        ))}
          </div>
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
                  <div id="div8">Ends in</div>
                  <div id="countdown" ><span><CountDown/></span></div>
                </div>
              </div>
            </div>
         </section>

         <main className="main" role="main">

            <aside className="sidebar1" aria-label="Filters and shop info">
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
                  <input id="priceRange" type="range" min="100" max="50000" value="50000" onChange={(e)=>setPriceMax(e.target.value)}/>
                </div>

                <div id="div9">
                  <label for="ratingFilter" id="label2">Min Rating</label>
                  <select id="ratingFilter" onChange={(e)=>setRatingFilter(e.target.value)}>
                    <option value="0">Any</option>
                    <option value="4">4 stars & up</option>
                    <option value="4.5">4.5 & up</option>
                  </select>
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

              <div id="div19">
                <div id="div20">
                  <div id="div21">Showing</div>
                  <div className="muted">{filtered.length + ' results'}</div>
                </div>

                <div id="div22">
                  <button id="toggleGrid" className="small-btn" title="Toggle grid">Grid</button>
                  <button id="toggleList" className="small-btn" title="Toggle list">List</button>
                </div>
              </div>

              <div className="products" id="products" aria-live="polite" aria-label="Products list">
                {filtered.map(p => (
                    <div key={p.id} className="product" product={p} onQuickView={() => setSelectedProduct(p)}>

                      <div className="img" aria-hidden="true">{p.images}</div>
                      <div id="div41"> 
                          <div id="div42">{p.title}</div>
                          <div className="tag">{p.tags}</div>
                      </div>
                        <div className="meta">
                            <div><span class="price">KES ${formatNumber(p.price)}</span> <span class="old-price">KES ${formatNumber(p.old)}</span></div>
                          <div className="muted">⭐ {p.rating}</div>
                        </div>
                        <div id="div43">{p.desc}</div>
                        <div className="actions">
                          <button class="small-btn quick-view" onClick={() => handleQuickView(p)}>Quick view</button>
                          <button className="small-btn add" onClick={()=>addToCart(p)} >Add</button>
                          <button className="small-btn wishlist">♡</button>
                        </div>
                        
                         {selectedProduct && (
                                <QuickViewModal
                                  product={selectedProduct}
                                  products={products}
                                  onClose={() => setSelectedProduct(null)}
                                  onSelectProduct={setSelectedProduct}
                                />
                              )}
                    </div>
                  ))}
              </div>

              <div className="shop-details">
                <h3>Customer Reviews</h3>
                <div id="div23">
                  <div id="div24">4.7</div>
                  <div className="muted">Based on 2,300+ reviews</div>
                </div>

                <div id="div25">
                  <div id="div26">
                    <div id="div27">John K.</div>
                    <div>
                      <div id="div28">Great phone — fast delivery</div>
                      <div className="muted" id="div29">Delivered within 24 hours. Good packaging. Battery life excellent.</div>
                    </div>
                  </div>
                </div>

                <hr/>

                <h3>Q & A</h3>
                <div className="muted">Ask shop a question about products, warranty, or delivery</div>
              </div>
            </section>
          </main>

           <nav className="floating-nav" aria-label="Quick shop navigation">
            <a href="#shopName">Overview</a>
            <a href="#filtersTitle">Filters</a>
            <a href="#heroTitle">Promotions</a>
            <a href="#policiesTitle">Policies</a>
          </nav>

    <a href="shoppingcart.html"><button id="cartCTA" class="cart-cta" aria-label="Open cart">
      <div>🛒 Cart</div>
      <div className="cart-count" id="cartCount"> {cartCount}</div>
    </button></a>

      </div>
  );
};

export default ShopPage