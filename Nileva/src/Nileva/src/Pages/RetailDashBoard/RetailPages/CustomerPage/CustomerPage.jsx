import { useState } from "react";
import customers from "../../../../data/customer";

import "./CustomerPage.css";

export default function CustomerPage() {

  const [selectedCustomer,
    setSelectedCustomer] =
    useState(customers[0]);

  const [search, setSearch] =
    useState("");

  const filteredCustomers =
    customers.filter(customer =>
      customer.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <div className="customer-page">

      <h1>Customers</h1>

      <div className="stats-grid">

        <div className="stat-card">
          <h3>Total Customers</h3>
          <p>1,245</p>
        </div>

        <div className="stat-card">
          <h3>New Customers</h3>
          <p>85</p>
        </div>

        <div className="stat-card">
          <h3>Returning</h3>
          <p>732</p>
        </div>

        <div className="stat-card">
          <h3>VIP Customers</h3>
          <p>120</p>
        </div>

      </div>

      <div className="toolbar">

        <input
          type="text"
          placeholder="Search customer..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>

      <div className="customer-layout">

        <div className="customer-list">

          <table>

            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Orders</th>
                <th>Spent</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {filteredCustomers.map(customer => (

                <tr
                  key={customer.id}
                  onClick={() =>
                    setSelectedCustomer(customer)
                  }
                >
                  <td>{customer.id}</td>
                  <td>{customer.name}</td>
                  <td>{customer.totalOrders}</td>
                  <td>KES {customer.totalSpent}</td>
                  <td>{customer.status}</td>
                </tr>

              ))}

            </tbody>

          </table>

        </div>

        <div className="customer-profile">

          {selectedCustomer && (

            <>
              <h2>
                {selectedCustomer.name}
              </h2>

              <p>
                {selectedCustomer.email}
              </p>

              <p>
                {selectedCustomer.phone}
              </p>

              <p>
                {selectedCustomer.location}
              </p>

              <hr />

              <h3>Shopping Statistics</h3>

              <div className="profile-grid">

                <div>
                  Orders:
                  {selectedCustomer.totalOrders}
                </div>

                <div>
                  Spent:
                  KES {selectedCustomer.totalSpent}
                </div>

                <div>
                  Avg Order:
                  KES {selectedCustomer.averageOrder}
                </div>

                <div>
                  Favorite:
                  {selectedCustomer.favoriteCategory}
                </div>

              </div>

              <hr />

              <h3>Loyalty Program</h3>

              <p>
                Tier:
                {selectedCustomer.membership}
              </p>

              <p>
                Points:
                {selectedCustomer.loyaltyPoints}
              </p>

              <hr />

              <h3>Recent Orders</h3>

              {selectedCustomer.recentOrders.map(order => (

                <div
                  key={order.id}
                  className="order-card"
                >
                  <strong>{order.id}</strong>

                  <p>{order.date}</p>

                  <p>
                    {order.items} Items
                  </p>

                  <p>
                    KES {order.total}
                  </p>
                </div>

              ))}

            </>
          )}

        </div>

      </div>

    </div>
  );
}

/**<CustomerPage>

    <CustomerStats />

    <CustomerToolbar>
        Search
        Filters
        Export
        AddCustomer
    </CustomerToolbar>

    <CustomerTable />

    <CustomerProfile>

        <CustomerInfo />

        <CustomerStatistics />

        <PurchaseHistory />

        <Wishlist />

        <Reviews />

        <Addresses />

        <CommunicationHistory />

        <LoyaltyProgram />

        <CustomerInsights />

    </CustomerProfile>

    <CustomerCharts />

</CustomerPage> */