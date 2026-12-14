import React, { useEffect, useState } from "react";
import "./TradePulseStore.css";
import "/src/styles/rootStyles.css";
import { Section } from "lucide-react";
import SideBar from "../../Components/Component/SideBar/SideBar.jsx";
import { ShoppingCart, Menu, Search, User } from "lucide-react";
import PulseCard from "../../Components/Cards/PulseCard";
import { Link, useNavigate } from "react-router-dom";
import products from "../../data/products";
import Footer1 from "../../Components/Component/Footer/Footer1";
import BulkOrderModal from "../../Components/Modals/BulkOrder/BulkOrderModel";
import similarProducts from "../../data/similarProducts.js"
import ShopGrid from "../ShopBrowsing/Components/ShopGrid.jsx";
import shopOptions from "./shopOptions.jsx";
import { useSelector } from "react-redux";
import {
    selectIsAuthenticated,
    selectUserProfile
} from "../../redux/slices/auth/authSelectors";


function TradePulseStore() {
  const navigate = useNavigate();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const userProfile = useSelector(selectUserProfile);
  const firstName = userProfile?.firstName || "User";
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [selectedCondition, setSelectedCondition] = useState("Brand New");
  const [sortOption, setSortOption] = useState("default");
  const [shoppingTier, setShoppingTier] = useState("Economy")
  

  const categories = ["All", ...new Set(products.map(p => p.category))];
  const brands = ["All", ...new Set(products.map(p => p.brand))];
  const conditions = ["Brand New", ...new Set(products.map(p=> p.condition))];
  const tiers = ["Economy", ...new Set(products.map(p => p.tier))];

  const filteredProducts = products.filter(product => {
    return (
      (selectedCategory === "All" ||
        product.category === selectedCategory) &&
        (selectedCondition === "all" ||
          product.condition === selectedCondition) &&
      (selectedBrand === "All" ||
        product.brand === selectedBrand) &&
        (shoppingTier === "Economy" || 
          product.tier === shoppingTier
        ) &&
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

    const [sidebarOpen, setSidebarOpen] = useState(false);

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
      };

    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 6;

    const lastIndex = currentPage * productsPerPage;
    const firstIndex = lastIndex - productsPerPage;

    const currentProducts = filteredProducts.slice(
      firstIndex,
      lastIndex
    );

    const totalPages = Math.ceil(
      products.length / productsPerPage
    );

    const displayedCount = Math.min(currentPage * productsPerPage, products.length);
    const sortedProducts = [...currentProducts].sort((a, b) => {
        switch (sortOption) {
          case "popular":
            return b.sales - a.sales;

          case "newest":
            return (
              new Date(b.createdAt) -
              new Date(a.createdAt)
            );

          case "low-high":
            return a.price - b.price;

          case "high-low":
            return b.price - a.price;

          default:
            return 0;
        }
    });
  
  const handleProfileNavigation = () => {
    if (isAuthenticated) {
        navigate("/profile");
    } else {
        navigate("/login");
    }
};

useEffect(() => {
  setCurrentPage(1);
}, [sortOption, ]);


  return (

    <div className="store-container">
      {/* TOP NAVBAR */}
      <header className="navbar" toggleSidebar = {toggleSidebar}>

        <div className="logo">
        <button className="hamburger" onClick={toggleSidebar}>
          ☰  
        </button>
        TP<span>ShopX</span>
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
          <p
              style={{ cursor: "pointer" }}
          >
              Hello, {isAuthenticated && firstName ? firstName : "User"}
          </p>
          <Link to="/orders"><p>Orders</p></Link>
          <Link to="/cart"><p>Cart 🛒</p></Link>
          <Link to="/wishlist"><p>Wishlist</p></Link>
          <Link to="/notification"><p>Notifications</p></Link>
         <p
              onClick={handleProfileNavigation}
              style={{ cursor: "pointer" }}
          >
              Profile 👤
          </p>
        </div>

      </header>

      {/* SECOND NAVBAR */}
      <div className="sub-navbar">
        <Link to="/home"><p>Home</p></Link>
        <Link to="/browseShop"><p>Shops</p></Link>
        <Link to="/deals"><p>Deals</p></Link>
        <Link to="/services"><p>Services</p></Link>
        <Link to="/list"><p>Create List</p></Link>
        <Link to="/agent"><p>Nileva Shopping Agent</p></Link>
        <Link to="/help"><p>Help</p></Link>
        <label>Choose where to Shop: </label>
        <select style={{marginTop : "15px", background:"#ffff"}}>
          <option>All Categories</option>
          <option>Supermarket</option>
          <option>Wholesale</option>
          <option>Pharmacy</option>
          <option>Electronics</option>
          <option>Fashion</option>
          <option>Hardware</option>
          <option>Beauty</option>
        </select>
      </div>

      {/* MAIN CONTENT */}
      <div className="main-content">

        {/* FILTER SIDEBAR */}
        <aside className="filters">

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

           <div className="filter-section">
            <h3>Condition</h3>

            <select
              value={selectedCondition}
              onChange={(e) => setSelectedCondition(e.target.value)}
            >
              {conditions.map((condition, index) => (
                <option key={index}>{condition}</option>
              ))}
            </select>
          </div>

          <div className="filter-section">
            <h3>Shopping Tier</h3>

            <select
              value={shoppingTier}
              onChange={(e) => setShoppingTier(e.target.value)}
            >
              {tiers.map((tier, index) => (
                 <option key ={index}>{tier}</option>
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
              setSelectedCondition("Brand New");
              setShoppingTier("Economy");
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
              <div className="muted">{displayedCount} /{filteredProducts.length + ' results'}</div>
            </div>
          <div id="div10">
            <label for="sortSelect" id="label3">Sort By</label>
            <select id="sortSelect" 
                value = {sortOption}
                onChange={(e)=>setSortOption(e.target.value)}>
              <option value="popular">Popularity</option>
              <option value="newest">New arrivals</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
              <option value="rating">Rating</option>
              <option value="discount">Biggest Discounts</option>
              <option value="rating">Highest Rated</option>
              <option value="most-reviewed">Most Reviewed</option>
              <option value="trending">Trending Near Me</option>
              <option value="stock"> In Stock First </option>
              <option value="recommended"> Recommended For You </option>
            </select>
          </div>
          </div>

          <div className="products-grid">

            {currentProducts.map(product => (
              <PulseCard
                 key={product.id}
                 image={product.image}
                 brand={product.brand}
                 rate={product.rating}
                 price={product.price}
                 description={product.description}
                 discount={product.discount}
                 condition={product.condition}
                 name={product.name}
                 item={product}
               />
            ))}
          </div>
        </section>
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
      <section className="similar">
          <div className="similarHeader">
              <h3>You Might Like This...</h3>
          </div>
          <div className="contents">
              {products.map((item) => (
          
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
              ))};
          </div>
        </section>
          <div className="similar">
            <div id="recentlyTop">
              <h2 id="rh2">Recently Viewed</h2>
            </div>
            <div className="recently-viewed-grid">
              {products.map((item) => (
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
              )
            )}
            </div>
          </div>
      {/* Overlay */}
      <div
        className={`overlay ${sidebarOpen ? "show-overlay" : ""}`}
        onClick={toggleSidebar}
      > <SideBar sidebarOpen={sidebarOpen}/></div>
      <Footer1/>
    </div>
  );
}

export default TradePulseStore