import React, { useState } from "react";

export default function SupplierPaymentDashboard() {
  const [storeBalance, setStoreBalance] = useState(125000);

  const [supplierName, setSupplierName] = useState("");
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("");
  const [dueDate, setDueDate] = useState("");

  const [orders, setOrders] = useState([]);
  const [history, setHistory] = useState([]);
  const [notifications, setNotifications] = useState([]);

  const saveOrder = () => {
    if (!supplierName || !phone || !amount || !dueDate) return;

    const order = {
      id: Date.now(),
      supplierName,
      phone,
      total: Number(amount),
      paid: 0,
      remaining: Number(amount),
      dueDate,
    };

    setOrders([...orders, order]);

    setNotifications((prev) => [
      `Order recorded. Total owed: KES ${amount}`,
      ...prev,
    ]);

    setSupplierName("");
    setPhone("");
    setAmount("");
    setDueDate("");
  };

  const makePayment = (id, paymentAmount) => {
    if (!paymentAmount) return;

    const payment = Number(paymentAmount);

    const updatedOrders = orders.map((order) => {
      if (order.id === id) {
        const newPaid = order.paid + payment;
        const remaining = order.total - newPaid;

        setStoreBalance((...prev) => prev - payment);

        setHistory((prev) => [
          {
            id: Date.now(),
            supplier: order.supplierName,
            paid: payment,
            remaining,
            date: new Date().toLocaleString(),
          },
          ...prev,
        ]);

        setNotifications((prev) => [
          `Payment successful. Remaining: KES ${remaining}`,
          ...prev,
        ]);

        return {
          ...order,
          paid: newPaid,
          remaining,
        };
      }

      return order;
    });

    setOrders(updatedOrders);
  };

  return (
    <div className="dashboard">
      {/* Top Balance Card */}
      <div className="balance-card">
        <h2>Store Central Balance</h2>
        <h1>KES {storeBalance.toLocaleString()}</h1>
      </div>

      <div className="grid">
        {/* Register Order */}
        <div className="card">
          <h2>Register Supplier Order</h2>

          <input
            type="text"
            placeholder="Supplier Name"
            value={supplierName}
            onChange={(e) => setSupplierName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

          <button onClick={saveOrder}>Save Order</button>
        </div>

        {/* Pending Payments */}
        <div className="card">
          <h2>Pending Payments</h2>

          {orders.map((order) => (
            <PendingPaymentCard
              key={order.id}
              order={order}
              onPay={makePayment}
            />
          ))}
        </div>

        {/* Transaction History */}
        <div className="card">
          <h2>Transaction History</h2>

          {history.map((item) => (
            <div className="history-item" key={item.id}>
              <strong>{item.supplier}</strong>
              <br />
              Paid: KES {item.paid}
              <br />
              Remaining: KES {item.remaining}
              <br />
              {item.date}
            </div>
          ))}
        </div>

        {/* Notifications */}
        <div className="card">
          <h2>Notifications</h2>

          {notifications.map((note, index) => (
            <p key={index}>{note}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

function PendingPaymentCard({ order, onPay }) {
  const [payAmount, setPayAmount] = useState("");

  return (
    <div className="payment-card">
      <h3>{order.supplierName}</h3>

      <p>Total: KES {order.total}</p>
      <p>Paid: KES {order.paid}</p>
      <p>Remaining: KES {order.remaining}</p>
      <p>Due: {order.dueDate}</p>

      <input
        type="number"
        placeholder="Enter amount"
        value={payAmount}
        onChange={(e) => setPayAmount(e.target.value)}
      />

      <button
        onClick={() => {
          onPay(order.id, payAmount);
          setPayAmount("");
        }}
      >
        Pay
      </button>
    </div>
  );
}