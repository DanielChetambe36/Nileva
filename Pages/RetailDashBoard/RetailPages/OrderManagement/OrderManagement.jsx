import { useState } from "react";
import "./OrderManagement.css";
import orders from "../../../../data/orders";
import ReceiptModal from "../../../../Components/Modals/ReceiptModal/ReceiptModal";

export default function OrderManagement() {

  const [selectedOrder, setSelectedOrder] =
    useState(orders[2]);
  const [showReceiptModal,
  setShowReceiptModal] =
  useState(false);  

  const [order, setOrders] = useState(orders);

    const incomingCount = orders.filter(
    order => order.status === "incoming"
    ).length;

    const processingCount = orders.filter(
    order => order.status === "processing"
    ).length;

    const pendingCount = orders.filter(
    order => order.status === "pending"
    ).length;

    const shippedCount = orders.filter(
    order => order.status === "shipped"
    ).length;

  const updateStatus = (orderId, newStatus) => {

  setOrders(prev =>
    prev.map(order =>
      order.id === orderId
        ? {
            ...order,
            status: newStatus
          }
        : order
    )
  );
};

const orderActions = () => {
  const shippedOrder = {
    ...selectedOrder,
    status: "shipped"
  };
  setOrders(prev =>
    prev.filter(
      order =>
        order.id !== selectedOrder.id
    )
  );
  setSelectedOrder(shippedOrder);
};

  return (
    <div className="orders-page">

      {/* LEFT PANEL */}

      <div className="incoming-panel">

        <h2>Incoming Orders</h2>

        <div className="orders-list">

          {order.map(order => (

            <div
              key={order.id}
              className="order-item"
              onClick={() =>
                setSelectedOrder(order)
              }
            >

              <span>
                Order #{order.id} - {order.customer}
              </span>

              <small>{order.status}</small>

            </div>

          ))}

        </div>

      </div>

      {/* CENTER PANEL */}

      <div className="details-panel">

        <h2>Order Details</h2>

        <div className="customer-info">

          <p>
            <strong>Order ID:</strong>
            {" "}
            {selectedOrder.id}
          </p>

          <p>
            <strong>Client Name:</strong>
            {" "}
            {selectedOrder.customer}
          </p>

          <p>
            <strong>Status:</strong>
            {" "}
             {selectedOrder.status}
          </p>

          <p>
            <strong>Address:</strong>
            {" "}
            {selectedOrder.address}
          </p>

        </div>

        <table>

          <thead>
            <tr>
              <th>Item</th>
              <th>Brand</th>
              <th>Quantity</th>
            </tr>
          </thead>

          <tbody>

            {selectedOrder.items.map(
              (item, index) => (

              <tr key={index}>
                <td>{item.item}</td>
                <td>{item.brand}</td>
                <td>{item.qty}</td>
              </tr>

            ))}

          </tbody>

        </table>

        <div className="instruction">
          <strong>Instruction:</strong>
          Verify and pack items for Customer or Courier pickup.
        </div>

      </div>

      {/* RIGHT PANEL */}

      <div className="actions-panel">

        <h2>Order Dashboard</h2>

       <div className="dashboard-cards">

          <div className="stat-card incoming-card">
            <span>Incoming</span>
            <h3>{incomingCount}</h3>
          </div>

          <div className="stat-card processing-card">
            <span>Processing</span>
            <h3>{processingCount}</h3>
          </div>

          <div className="stat-card pending-card">
            <span>Pending</span>
            <h3>{pendingCount}</h3>
          </div>

          <div className="stat-card shipped-card">
            <span>Shipped</span>
            <h3>{shippedCount}</h3>
          </div>

        </div>
        <hr />

        <h2>Order Actions</h2>

        <div className="actions">

          <button
            className="processing"
            onClick={() =>
                updateStatus(selectedOrder.id, "processing")
            }
            >
            Mark Processing
            </button>

          <button
            className="shipped"
            onClick={orderActions}
            >
            Mark Shipped
         </button>

          <button
            className="pending"
            onClick={() =>
                updateStatus(selectedOrder.id, "pending")
            }
            >
            Mark Pending
          </button>

          <button
            className="receipt"
            onClick={() =>
                setShowReceiptModal(true)
            }
            >
            Print Receipt
        </button>

        </div>

        <hr />

      </div>

      {
        showReceiptModal && (
            <ReceiptModal
            order={selectedOrder}
            onClose={() =>
                setShowReceiptModal(false)
            }
            />
        )
        }
    </div>
  );
}