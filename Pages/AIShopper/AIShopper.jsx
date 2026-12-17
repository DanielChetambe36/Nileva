import React, { useState } from "react";
import "./AIShopper.css";

const AIShopper = () => {

  const [section, setSection] = useState("agent");
  const [chat, setChat] = useState([
    { text: "Hello 👋 Tell me what you want to buy.", type: "ai" }
  ]);
  const [input, setInput] = useState("");

  const [order, setOrder] = useState({});
  const [selectedRetailer, setSelectedRetailer] = useState(null);
  const [orderID, setOrderID] = useState("");

  const retailers = [
    { name: "QuickMart", price: 180, distance: 0.8 },
    { name: "Mama Tasha Shop", price: 170, distance: 1.2 },
    { name: "City Supermarket", price: 190, distance: 0.5 }
  ];

  // 🧠 Parse Intent
  const parseIntent = (text) => {
    let qty = 1;
    let product = "item";

    let q = text.match(/\d+/);
    if (q) qty = q[0];

    if (text.toLowerCase().includes("sugar")) product = "Sugar";
    if (text.toLowerCase().includes("bread")) product = "Bread";

    return { product, quantity: qty };
  };

  // 💬 Send Message
  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg = { text: input, type: "user" };
    const parsed = parseIntent(input);

    setChat(prev => [...prev, userMsg, { text: "Searching nearby retailers...", type: "ai" }]);
    setOrder(parsed);
    setInput("");

    setTimeout(() => setSection("retailers"), 800);
  };

  // 🛒 Select Retailer
  const selectRetailer = (retailer) => {
    setSelectedRetailer(retailer);
    setSection("cart");
  };

  // 📦 Place Order
  const placeOrder = (e) => {
    e.preventDefault();
    const id = "TP-" + Math.floor(Math.random() * 100000);
    setOrderID(id);
    setSection("tracking");
  };

  return (
    <div className="app">

      {/* HEADER */}
      <header>TradePulse AI Shopper</header>

      {/* NAV */}
      <nav>
        <span onClick={() => setSection("agent")}>AI Agent</span>
        <span onClick={() => setSection("cart")}>Cart</span>
        <span onClick={() => setSection("tracking")}>Track Order</span>
        <span onClick={() => setSection("history")}>Orders</span>
      </nav>

      <div className="container">

        {/* AI AGENT */}
        {section === "agent" && (
          <>
            <div className="chat-area">
              {chat.map((msg, i) => (
                <div key={i} className={`message ${msg.type}`}>
                  {msg.text}
                </div>
              ))}
            </div>

            <div className="input-area">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Buy 2kg sugar"
              />
              <button onClick={sendMessage}>Send</button>
            </div>
          </>
        )}

        {/* RETAILERS */}
        {section === "retailers" && (
          <div>
            <h3>Nearby Retailers</h3>
            {retailers.map((r, i) => (
              <div key={i} className="card">
                <h4>{r.name}</h4>
                <p>Product: {order.product}</p>
                <p>Price: KES {r.price}</p>
                <p>Distance: {r.distance} km</p>
                <button onClick={() => selectRetailer(r)}>
                  Select Retailer
                </button>
              </div>
            ))}
          </div>
        )}

        {/* CART */}
        {section === "cart" && selectedRetailer && (
          <div>
            <h3>Your Cart</h3>
            <div className="card">
              <p>Product: {order.product}</p>
              <p>Quantity: {order.quantity}</p>
              <p>Retailer: {selectedRetailer.name}</p>
              <p>Total: KES {selectedRetailer.price * order.quantity}</p>
            </div>
            <button onClick={() => setSection("checkout")}>
              Checkout
            </button>
          </div>
        )}

        {/* CHECKOUT */}
        {section === "checkout" && (
          <div>
            <h3>Checkout</h3>
            <form onSubmit={placeOrder}>
              <input required placeholder="Delivery Address" />
              <select>
                <option>M-Pesa</option>
                <option>Card</option>
              </select>
              <button type="submit">Place Order</button>
            </form>
          </div>
        )}

        {/* TRACKING */}
        {section === "tracking" && (
          <div>
            <h3>Order Tracking</h3>
            <div className="card">
              <p>Order ID: {orderID || "Not placed"}</p>
              <p>Status: Preparing</p>
            </div>
          </div>
        )}

        {/* HISTORY */}
        {section === "history" && (
          <div>
            <h3>Order History</h3>
            <div className="card">
              <p>2kg Sugar</p>
              <p>Retailer: QuickMart</p>
              <p>Status: Delivered</p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default AIShopper