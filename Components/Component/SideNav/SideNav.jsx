import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./SideNav.css";

function SideNav() {

  const navigate = useNavigate();
  return (
    <aside className="aside">
      <div className="head">
        <button onClick={() => navigate("/home")}> ☰  </button>
        <img></img>
        <h3>Nileva</h3>
      </div>
      <div>
        <nav className="nav">
          <ul>
            <li><Link to="/home">Home</Link></li>
            <li><Link to="/shop">Shop</Link></li>
            <li><Link to="/categories">Categories</Link></li>
            <li><Link to="/brands">Brands</Link></li>
            <li><Link to="/deals">Deals</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/agent">AI Shopping Agent</Link></li>
          </ul>
      </nav>
      </div>
    </aside>
  );
}

export default SideNav