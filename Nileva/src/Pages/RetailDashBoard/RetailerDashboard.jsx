import React, { useState,} from "react";
import "./RetailerDashboard.css";
import { Link, useNavigate } from "react-router-dom";

import DashboardHome from "./RetailPages/DashboardHome1.jsx";
import Products from "./RetailPages/Products";
import InventoryPage from "./RetailPages/Inventory/InventoryPage.jsx";
import OrderManagement from "./RetailPages/OrderManagement/OrderManagement.jsx";
import CustomerPage from "./RetailPages/CustomerPage/CustomerPage.jsx";
import PromotionPage from "./RetailPages/PromotionPage/PromotionPage.jsx";
import SupplierPage from "./RetailPages/SupplierPage/SupplierPage.jsx";
import DeliveryPage from "./RetailPages/Deliveries/DeliveriesPage.jsx";
import InsightsPage from "./RetailPages/InsightsPage/InsightsPage.jsx";
import Profile from "./RetailPages/Profile";
import HomePage from "../HomePage/Homepage.jsx"
import SupplierPaymentDashboard from "./RetailPages/SupplierPayment/SupplierPaymentDashBoard.jsx";
import SupplierOffers from "./RetailPages/SupplierOffers/SupplierOffers.jsx";

function RetailerDashboard() {
  const [activePage, setActivePage] = useState("insights");
  const navigate = useNavigate();

  const renderPage = () => {
    switch (activePage) {
      case "products":
        return <Products />;

      case "inventory":
        return <InventoryPage />;

      case "orders":
        return <OrderManagement />;

      case "customers":
        return <CustomerPage />;

      case "promotions":
        return <PromotionPage />;

      case "suppliers":
        return <SupplierPage />;

      case "deliveries":
        return <DeliveryPage />;

      case "insights":
        return <InsightsPage />;

      case "analytics":
        return <ReportsPage />;  

      case "credit":
        return <SupplierPaymentDashboard/>;  

      default:
        return <InsightsPage />;
    }
  };

  return (
    <div className="retailer-dashboard"> 
       <header className="headertop" style={{display:"flex", flexWrap:"wrap"}}>
        <div className="shop-profile" aria-hidden="false" style={{marginLeft: "-20px"}}>
          <div className="shop-avatar" aria-hidden="true" style={{height:"60px"}}>ES</div>
          <div className="shop-title">
            <span><h1 id="shopName" className="muted" style={{color:"#ffff"}}>Example Shop — Electronics & Accessories </h1></span>
            <div className="shop-meta">
              <div><span className="badge">Verified</span></div>
              <div aria-label="rating">⭐ 4.7</div>
              <div className="muted" style={{color:"rgb(248, 173, 61)"}}>• Open now · Closes 21:00</div>
            </div>
          </div>
        </div>
        <div className="user-info">
            <div className="nav-links">
                      <Link to="/login"><span>Welcome, Retailer</span></Link>
                      <Link to="/orders"><p>Orders</p></Link>
                      <Link to="/cart"><p>Cart 🛒</p></Link>
                      <Link to="/wishlist"><p>Wishlist</p></Link>
                      <Link to="/notification"><p>Notifications</p></Link>
                      <Link to = "/profile"><p>Profle 👤</p></Link>
                    </div>
        </div>
       </header>

     {/*Sidebar */}
    <aside className="sidebar3">
        <nav style={{display: "flex", flexWrap:"wrap"}}>
              <ul>
                <li><button  onClick={() => navigate("/home")}>Home</button></li>
                <li><button  onClick={() => setActivePage("products")}>Products</button></li>
                <li><button  onClick={() => setActivePage("inventory")}>Inventory</button></li>
                <li><button  onClick={() => setActivePage("orders")}>Orders</button></li>
                <li><button  onClick={() => setActivePage("customers")}>Customers</button></li>
                <li><button  onClick={() => setActivePage("promotions")}>Promotions</button></li>
                <li><button  onClick={() => setActivePage("suppliers")}>Suppliers</button></li>
                <li><button  onClick={() => setActivePage("credit")}>Credit Management</button></li>
                <li><button  onClick={() => setActivePage("deliveries")}>Deliveries</button></li>
                <li><button  onClick={() => setActivePage("insights")}>Insights</button></li>
                <li><button  onClick={() => navigate("/analytics")}>Analytics</button></li>
                <li><button  onClick={() => navigate("/settings")}>Profile</button></li>
            </ul>
        </nav>
    </aside>

      {/* Main Content */}
      <div className="main-content">
        {renderPage()}
      </div>

    </div>
  );
}

export default RetailerDashboard;