import './OrdersPage.css';
import { useState } from "react";
import { useNavigate } from 'react-router-dom';


const ordersData = [
  {
    id: "TP001",
    product: "SmartPhone X Pro",
    image: "https://via.placeholder.com/100",
    price: 490,
    status: "Pending",
    date: "20 Apr 2026",
    payment: "M-Pesa"
  },
  {
    id: "TP002",
    product: "Wireless Headphones",
    image: "https://via.placeholder.com/100",
    price: 120,
    status: "Shipped",
    date: "19 Apr 2026",
    payment: "Visa **** 4242"
  },
  {
    id: "TP003",
    product: "Smart Watch",
    image: "https://via.placeholder.com/100",
    price: 220,
    status: "Delivered",
    date: "18 Apr 2026",
    payment: "M-Pesa"
  }
];

function OrdersPage() {
  const [filter, setFilter] = useState("All");

  const filteredOrders =
    filter === "All"
      ? ordersData
      : ordersData.filter(o => o.status === filter);

  return (
    <div className="order-page">

      <h2>🛍️ My Orders</h2>

      {/* FILTERS */}
      <div className="filters1">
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

      {/* ORDER LIST */}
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
   ORDER CARD COMPONENT
=========================== */
function OrderCard({ order }) {
   const navigate = useNavigate();
  return (
    <div className="order-card">

      {/* LEFT */}
      <div className="order-left">
        <img src={order.image} alt={order.product} />

        <div className="order-details">
          <h4>{order.product}</h4>
          <p>Order ID: {order.id}</p>
          <p>{order.date}</p>

          <span className={`status ${order.status.toLowerCase()}`}>
            {order.status}
          </span>
        </div>
      </div>

      {/* CENTER (Extra Details) */}
      <div className="order-middle">
        <p><strong>Total:</strong> ${order.price}</p>
        <p><strong>Payment:</strong> {order.payment}</p>

        <OrderProgress status={order.status} />
      </div>

      {/* RIGHT */}
      <div className="order-right">
        <button className="btn view">View Details</button>
       

        {order.status === "Pending" && (
          <button className="btn cancel">Cancel</button>
        )}

        {order.status === "Delivered" && (
          <>
          <button className="btn reorder">Buy Again</button>
          <button className="btn reorder">Rate Courier</button>
          <button className="btn reorder">Write Review</button>
          </>
        )}

         {order.status === "Shipped" && (
          <button onClick={() => navigate("/orderPage")} className="btn track">Track Order</button>
        )}
      </div>

    </div>
  );
}


/* ===========================
   ORDER PROGRESS COMPONENT
=========================== */
function OrderProgress({ status }) {
  const steps = ["Pending", "Shipped", "Delivered"];

  return (
    <div className="progress">
      {steps.map((step, index) => {
        const active = steps.indexOf(status) >= index;

        return (
          <div key={step} className="progress-step">
            <div className={active ? "circle active" : "circle"}></div>
            <p>{step}</p>
          </div>
        );
      })}
    </div>
  );
}