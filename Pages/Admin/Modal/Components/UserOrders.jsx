import React, { useMemo, useState } from "react";
import "./UserOrders.css";
import orderData from "../../../../data/orderData";

export default function UserOrders() {
  const [search, setSearch] = useState("");

  const filteredOrders = useMemo(() => {
    const value = search.toLowerCase();

    return orderData.filter(order =>
      Object.values(order).join(" ").toLowerCase().includes(value)
    );
  }, [search]);

  return (
    <div className="user-orders">
      <div className="orders-toolbar">
        <h2>User Orders</h2>
        <input
          type="text"
          placeholder="Search Order ID, Transaction ID, Retailer ID, Shop..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="orders-table">
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Transaction ID</th>
              <th>Retailer ID</th>
              <th>Shop</th>
              <th>Products</th>
              <th>Total (KES)</th>
              <th>Payment</th>
              <th>Payment Status</th>
              <th>Order Status</th>
              <th>Delivery</th>
              <th>Order Date</th>
              <th>Delivery Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map(order => (
              <tr key={order.orderId}>
                <td>{order.orderId}</td>
                <td>{order.transactionId}</td>
                <td>{order.retailerId}</td>
                <td>{order.shopName}</td>
                <td>{order.productCount}</td>
                <td>{order.total.toLocaleString()}</td>
                <td>{order.paymentMethod}</td>
                <td>{order.paymentStatus}</td>
                <td>{order.orderStatus}</td>
                <td>{order.deliveryStatus}</td>
                <td>{order.orderDate}</td>
                <td>{order.deliveryDate}</td>

                <td>
                  <button>View</button>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}