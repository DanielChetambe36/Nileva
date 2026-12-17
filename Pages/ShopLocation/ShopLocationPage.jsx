import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./ShopLocation.css";
import shops from "../../data/shops";

const ShopLocationPage = () => {

  const [location, setLocation] = useState("None");
  const [selectedShop, setSelectedShop] = useState({
    name: "Select a Shop",
    image: "",
    isOpen: true,
    distance: "0 km"
  });

  const [chat, setChat] = useState([]);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  // 📍 Change location
  const handleLocationChange = (e) => {
    setLocation(e.target.value);
  };

  // 🏪 Load shop
  const loadShop = (shop) => {
    setSelectedShop({
      name: shop.name,
      image: shop.img,
      isOpen: true,
      distance: "1.2 km"
    });
  };

  // 💬 Chat system
  const sendChat = () => {
    if (!message.trim()) return;

    const userMsg = { text: message, type: "user" };
    const botMsg = {
      text: "Support: Thanks — we received your message and will respond shortly.",
      type: "ai"
    };

    setChat(prev => [...prev, userMsg]);

    setTimeout(() => {
      setChat(prev => [...prev, botMsg]);
    }, 800);

    setMessage("");
  };

  return (
    <div className="shop-page">

      {/* HEADER */}
      <header>
        <div className="logo">TradePulse</div>

        <div className="controls">

          <select onChange={handleLocationChange}>
            <option>Select Location</option>
            <option>Kibabii</option>
            <option>Kanduyi</option>
            <option>Bungoma Town</option>
            <option>Kitale Town</option>
            <option>Kiminini</option>
          </select>

          <div>Current: {location}</div>

          <input placeholder="Search location..." />
          <button onClick={() => navigate("/listPage")}>Create List</button>

        </div>
      </header>

      {/* MAIN */}
      <main>

        {/* SELECTED SHOP */}
        <section className="selected-shop">

          <h2>{selectedShop.name}</h2>
          <p>Explore products, services, and offers</p>

          <div className="shop-hero">
            {selectedShop.image && (
              <img src={"https://images.unsplash.com/photo-1542838132-92c53300491e"} alt="shop" style={{
          width: "100%",
          height: "150px",
          objectFit: "cover",
        }}  />
            )}
            <div className="overlay">
              <span className={selectedShop.isOpen ? "open" : "closed"}>
                {selectedShop.isOpen ? "Open Now" : "Closed"}
              </span>
              <span>{selectedShop.distance}</span>
            </div>
          </div>

          {/* ACTIONS */}
          <div className="actions">
            <button>View Images</button>
            <button>Top Products</button>
            <button>Services</button>
            <button>Accessibility</button>
          </div>

          {/* META */}
          <div className="meta">
            <button>⭐ 4.8 Rating</button>
            <button>24/7</button>
            <button>Offers Available</button>
            <button onClick={() => navigate("/shopPage")}>Browse Products</button>
            <button>Subscribe</button>
          </div>

          {/* CHAT */}
          <div className="chat-box">
            <h4>Live Chat</h4>

            <div className="messages">
              {chat.map((m, i) => (
                <div key={i} className={`msg ${m.type}`}>
                  {m.text}
                </div>
              ))}
            </div>

            <div className="chat-input">
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type message..."
              />
              <button onClick={sendChat}>Send</button>
            </div>
          </div>

        </section>

        {/* OTHER SHOPS */}
        <aside className="other-shops">
          <h3>Other Shops</h3>

          {shops.map((shop, i) => (
            <div
              key={i}
              className="shop-item"
              onClick={() => loadShop(shop)}
            >
              {shop.name}
            </div>
          ))}
        </aside>

      </main>

    </div>
  );
};

export default ShopLocationPage