import React, { useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import "./Header.css";
import Homepage from "./Pages/Homepage.jsx";
function HeaderComponent() {

  const navigate = useNavigate(); // 👈 initialize navigate

  useEffect(() => {
    console.log("Component Mounted");
  }, []);

  const goToShop = (value) => {
    console.log("Selected:", value);
    if (value) {
      navigate(`/shop?type=${value}`); // optional dynamic navigation
    }
  };

  return (
    <header className="header">

      <div className="header-top">

        <div className="logo">
          <img src="https://images.unsplash.com/photo-1542838132-92c53300491e" alt="Smart Retail Logo" style={{
            width: "60px",
            height: "60px",
            objectFit: "cover",
            borderRadius: "5px",
          }} />
        </div>

        <div className="location">
          <label id="label-header">Choose where to shop:</label>
          <select id="shop-select" onChange={(e) => goToShop(e.target.value)}>
            <option value="">--Select Shop Type--</option>
            <option value="local">Local Stores</option>
            <option value="general">General Shop</option>
            <option value="dedicated">Dedicated Shops</option>
            <option value="minimarket">Minimarket</option>
            <option value="supermarket">Supermarket</option>
            <option value="retailers">Retailers</option>
            <option value="wholesalers">Wholesalers</option>
          </select>
        </div>

        <div className="search-bar">
          <input type="text" placeholder="Search products, brands, shops..."/>
        </div>

         <div className="header-links">
            <Link to="/wishlist">Wishlist</Link>
            <Link to="/orders">Orders</Link>
            <Link to="/messages">Notifications</Link>
            <Link to="/help">Help</Link> 
            <Link to="/login">Account</Link> 
         </div>

        <button id="cartCTA" className="cart-cta" onClick={() => navigate("/cart")}>
          <div>🛒 Cart</div>
          <div className="cart-count">0</div>
        </button>

      </div>

        <nav className="navbar"> 
          <ul> 
              <li><Link to= "/">Home</Link></li>
              <li><Link to="/shop">Shop / Products</Link></li> 
              <li><Link to="/categories">Categories</Link></li> 
              <li><Link to="/brands">Brands</Link></li> 
              <li><Link to="/deals">Deals & Offers</Link></li> 
              <li><Link to="/new">New Arrivals</Link></li> 
              <li><Link to="/top-rated">Top Rated</Link></li> 
              <li><Link to="/services">Service Shops</Link></li> 
              <li><Link to="/agent">AI Shopping Agent</Link></li> 
           </ul> 
        </nav>

    </header>
  );
}

export default HeaderComponent