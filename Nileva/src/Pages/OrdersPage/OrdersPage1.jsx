import "./OrdersPage1.css";
import { useState } from "react";

const ordersData = [
  {
    id: "TP001",
    status: "Pending",
    date: "20 Apr 2026",
    payment: "M-Pesa",
    items: [
      {
        name: "SmartPhone X Pro",
        image: "https://via.placeholder.com/80",
        price: 490,
        qty: 1
      },
      {
        name: "Wireless Earbuds",
        image: "https://via.placeholder.com/80",
        price: 80,
        qty: 2
      }
    ]
  },
  {
    id: "TP002",
    status: "Delivered",
    date: "18 Apr 2026",
    payment: "Visa **** 4242",
    items: [
      {
        name: "Smart Watch",
        image: "https://via.placeholder.com/80",
        price: 220,
        qty: 1
      }
    ]
  }
];

function OrdersPage() {
  const [filter, setFilter] = useState("All");

  const filteredOrders =
    filter === "All"
      ? ordersData
      : ordersData.filter(o => o.status === filter);

  return (
    <div className="orders-page">
      <h2>🛍️ My Orders</h2>

      {/* FILTERS */}
      <div className="filters">
        {["All", "Pending", "Shipped", "Delivered"].map(f => (
          <button
            key={f}
            className={filter === f ? "active" : ""}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* ORDERS */}
      <div className="orders-container">
        {filteredOrders.map(order => (
          <OrderCard key={order.id} order={order} />
        ))}
      </div>
    </div>
  );
}

export default OrdersPage


/* ===========================
   ORDER CARD
=========================== */
function OrderCard({ order }) {
  const total = order.items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="order-card">

      {/* HEADER */}
      <div className="order-header">
        <div>
          <p><strong>Order ID:</strong> {order.id}</p>
          <p>{order.date}</p>
        </div>

        <span className={`status ${order.status.toLowerCase()}`}>
          {order.status}
        </span>
      </div>

      {/* ITEMS LIST */}
      <div className="order-items">
        {order.items.map((item, index) => (
          <OrderItem key={index} item={item} />
        ))}
      </div>

      {/* FOOTER */}
      <div className="order-footer">
        <div>
          <p><strong>Total:</strong> ${total}</p>
          <p><strong>Payment:</strong> {order.payment}</p>
        </div>

        <div className="order-actions">
          <button className="btn view">View Details</button>
          <button className="btn track">Track</button>

          {order.status === "Pending" && (
            <button className="btn cancel">Cancel</button>
          )}

          {order.status === "Delivered" && (
            <button className="btn reorder">Buy Again</button>
          )}
        </div>
      </div>

    </div>
  );
}


/* ===========================
   SINGLE ITEM
=========================== */
function OrderItem({ item }) {
  return (
    <div className="order-item">
      <img src={item.image} alt={item.name} />

      <div className="item-details">
        <p>{item.name}</p>
        <p>Qty: {item.qty}</p>
      </div>

      <div className="item-price">
        ${item.price}
      </div>
    </div>
  );
}