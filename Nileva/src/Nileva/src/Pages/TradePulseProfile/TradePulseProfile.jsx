import React, { useState } from "react";
import "./TradePulseProfile.css";
import { useNavigate } from "react-router-dom";

function TradePulseProfile() {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    name: "Daniel Chetambe",
    username: "@danielc",
    email: "daniel@gmail.com",
    phone: "+254700000000",
    location: "Nairobi, Kenya",
    memberSince: "January 2026",
    points: 2500,
  });

  const [notifications, setNotifications] = useState({
    promotions: true,
    orders: true,
    delivery: true,
    products: false,
  });

  const [addresses, setAddresses] = useState([
    {
      id: 1,
      title: "Home",
      address: "Westlands, Nairobi",
    },
    {
      id: 2,
      title: "Work",
      address: "Upper Hill, Nairobi",
    },
  ]);

  const [wishlist] = useState([
    "Wireless Mouse",
    "Gaming Keyboard",
    "Laptop Stand",
  ]);

  const [orders] = useState([
    {
      id: "TP001",
      product: "Wireless Mouse",
      status: "Delivered",
    },
    {
      id: "TP002",
      product: "Laptop Stand",
      status: "In Transit",
    },
  ]);

  const toggleNotification = (field) => {
    setNotifications({
      ...notifications,
      [field]: !notifications[field],
    });
  };

  return (
    <div className="profile-container">

      {/* SIDEBAR */}

      <div className="profile-sidebar">
        <img
          src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
          alt="profile"
        />

        <h2>{user.name}</h2>
        <p>{user.username}</p>

        <ul>
          <li>Dashboard</li>
          <li>Orders</li>
          <li>Wishlist</li>
          <li>Addresses</li>
          <li>Rewards</li>
          <li>TradePulse Wallet</li>
          <li>Security</li>
          <li>Settings</li>
        </ul>

        <button className="logout-btn">
          Logout
        </button>
      </div>

      {/* MAIN CONTENT */}

      <div className="profile-main">

        {/* PROFILE HEADER */}

        <div className="profile-header card">
          <h1>My Profile</h1>

          <p>Email: {user.email}</p>
          <p>Phone: {user.phone}</p>
          <p>Location: {user.location}</p>
          <p>Member Since: {user.memberSince}</p>

          <button onClick={() => navigate("/editProfile")}>Edit Profile</button>
        </div>

        {/* SUMMARY */}

        <div className="summary-grid">

          <div className="summary-card">
            <h2>25</h2>
            <p>Total Orders</p>
          </div>

          <div className="summary-card">
            <h2>{wishlist.length}</h2>
            <p>Wishlist</p>
          </div>

          <div className="summary-card">
            <h2>8</h2>
            <p>Reviews</p>
          </div>

          <div className="summary-card">
            <h2>{user.points}</h2>
            <p>Reward Points</p>
          </div>

        </div>

        {/* ORDERS */}

        <div className="card">
          <h2>Recent Orders</h2>

          {orders.map((order) => (
            <div className="item-row" key={order.id}>
              <span>{order.id}</span>
              <span>{order.product}</span>
              <span>{order.status}</span>
            </div>
          ))}
        </div>

        {/* WISHLIST */}

        <div className="card">
          <h2>Wishlist</h2>

          {wishlist.map((item, index) => (
            <div className="item-row" key={index}>
              <span>{item}</span>
              <button>Add To Cart</button>
            </div>
          ))}
        </div>

        {/* ADDRESSES */}

        <div className="card">
          <h2>Saved Addresses</h2>

          {addresses.map((address) => (
            <div className="item-row" key={address.id}>
              <div>
                <strong>{address.title}</strong>
                <p>{address.address}</p>
              </div>

              <button>Edit</button>
            </div>
          ))}
        </div>

        {/* REWARDS */}

        <div className="card">
          <h2>TradePulse Rewards</h2>

          <h1>{user.points} Points</h1>

          <button>Redeem Rewards</button>
        </div>

        {/* NOTIFICATIONS */}

        <div className="card">
          <h2>Notification Settings</h2>

          <label>
            <input
              type="checkbox"
              checked={notifications.promotions}
              onChange={() =>
                toggleNotification("promotions")
              }
            />
            Promotions
          </label>

          <label>
            <input
              type="checkbox"
              checked={notifications.orders}
              onChange={() =>
                toggleNotification("orders")
              }
            />
            Order Updates
          </label>

          <label>
            <input
              type="checkbox"
              checked={notifications.delivery}
              onChange={() =>
                toggleNotification("delivery")
              }
            />
            Delivery Alerts
          </label>

          <label>
            <input
              type="checkbox"
              checked={notifications.products}
              onChange={() =>
                toggleNotification("products")
              }
            />
            New Products
          </label>
        </div>

      </div>

    </div>
  );
}

export default TradePulseProfile