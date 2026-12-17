import { useState } from "react";
import deliveries from "../../../../data/deliveries";

import "./DeliveryPage.css";

function DeliveryPage() {

  const [selectedDelivery, setSelectedDelivery] =
    useState(null);

  const [search, setSearch] = useState("")

  const total = deliveries.length;

  const pending =
    deliveries.filter(
      d => d.status === "Pending Pickup"
    ).length;

  const transit =
    deliveries.filter(
      d => d.status === "In Transit"
    ).length;

  const delivered =
    deliveries.filter(
      d => d.status === "Delivered"
    ).length;

  const filterDelivery = deliveries.filter(
    d => d.trackingId.includes(search)
  );  

  return (
    <div className="delivery-page">

      <div className="page-header">
        <h1>Delivery Management</h1>
      </div>

      {/* KPI CARDS */}

      <div className="delivery-stats">

        <div className="stat-card">
          <h3>Total Deliveries</h3>
          <span>{total}</span>
        </div>

        <div className="stat-card">
          <h3>Pending</h3>
          <span>{pending}</span>
        </div>

        <div className="stat-card">
          <h3>In Transit</h3>
          <span>{transit}</span>
        </div>

        <div className="stat-card">
          <h3>Delivered</h3>
          <span>{delivered}</span>
        </div>

      </div>

      <div className="toolbar">

        <input
          type="text"
          placeholder="Search delivery..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>

      {/* MAIN GRID */}

      <div className="delivery-grid">

        {/* TABLE */}

        <div className="delivery-table-section">

          <h2>Active Deliveries</h2>

          <table>

            <thead>
              <tr>
                <th>Tracking</th>
                <th>Customer</th>
                <th>Courier</th>
                <th>Status</th>
                <th>Destination</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {filterDelivery.map(delivery => (

                <tr key={delivery.trackingId}>

                  <td>{delivery.trackingId}</td>

                  <td>{delivery.customer}</td>

                  <td>{delivery.courier}</td>

                  <td>
                    <span
                      className={
                        delivery.status
                          .replace(/\s/g, "")
                          .toLowerCase()
                      }
                    >
                      {delivery.status}
                    </span>
                  </td>

                  <td>{delivery.destination}</td>

                  <td>
                    <button
                      onClick={() =>
                        setSelectedDelivery(delivery)
                      }
                    >
                      Track
                    </button>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* TRACKING PANEL */}

        <div className="tracking-panel">

          <h2>Tracking Details</h2>

          {!selectedDelivery ? (
            <p>Select delivery to track.</p>
          ) : (
            <>
              <p>
                <strong>Tracking:</strong>
                {" "}
                {selectedDelivery.trackingId}
              </p>

              <p>
                <strong>Order:</strong>
                {" "}
                {selectedDelivery.orderId}
              </p>

              <p>
                <strong>Courier:</strong>
                {" "}
                {selectedDelivery.courier}
              </p>

              <p>
                <strong>Vehicle:</strong>
                {" "}
                {selectedDelivery.vehicle}
              </p>

              <p>
                <strong>Current Location:</strong>
                {" "}
                {selectedDelivery.currentLocation}
              </p>

              <p>
                <strong>ETA:</strong>
                {" "}
                {selectedDelivery.eta}
              </p>

              <p>
                <strong>Cost:</strong>
                {" "}
                KES {selectedDelivery.deliveryCost}
              </p>

              <div className="timeline">

                <div>✓ Order Created</div>
                <div>✓ Packed</div>

                <div>
                  {selectedDelivery.status !==
                  "Pending Pickup"
                    ? "✓ Picked Up"
                    : "○ Picked Up"}
                </div>

                <div>
                  {selectedDelivery.status ===
                    "In Transit" ||
                  selectedDelivery.status ===
                    "Delivered"
                    ? "✓ In Transit"
                    : "○ In Transit"}
                </div>

                <div>
                  {selectedDelivery.status ===
                  "Delivered"
                    ? "✓ Delivered"
                    : "○ Delivered"}
                </div>

              </div>
            </>
          )}

        </div>

      </div>

      {/* COURIER PERFORMANCE */}

      <div className="courier-section">

        <h2>Courier Performance</h2>

        <table>

          <thead>
            <tr>
              <th>Courier</th>
              <th>Deliveries</th>
              <th>Success Rate</th>
              <th>Avg Time</th>
            </tr>
          </thead>

          <tbody>

            <tr>
              <td>TradePulse Fleet</td>
              <td>340</td>
              <td>99%</td>
              <td>1.8 hrs</td>
            </tr>

            <tr>
              <td>RiderX</td>
              <td>280</td>
              <td>97%</td>
              <td>2.3 hrs</td>
            </tr>

            <tr>
              <td>FastExpress</td>
              <td>190</td>
              <td>95%</td>
              <td>3.0 hrs</td>
            </tr>

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default DeliveryPage;