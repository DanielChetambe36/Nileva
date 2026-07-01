import "./track.css"
import retailers from "../../data/retailers";
function OrderTrack(){
   
    return(
        <>
            {/**HEADER */}
            <header class="header3">
                <button class="back-btn">← Back</button>
                <h1>Track Your Order</h1>
                <div class="header-actions">
                    <input type="text" placeholder="Search Order ID..." class="search-bar"/>
                    <button class="help-btn">Help</button>
                </div>
            </header>

            {/**ORDER SUMMARY  */}
            <section class="order-summary">
                <h2>Order Summary</h2>
                <div class="summary-grid">
                    <div className="summery">
                        <p><strong>Order ID:</strong> TP12345678</p>
                        <p><strong>Date:</strong> 26 Feb 2026</p>
                        <p><strong>Seller:</strong> Nairobi Electronics Store</p>
                        <p><strong>Payment Status:</strong> <span class="paid">Paid</span></p>
                        <p><strong>Grand Total:</strong> <span class="paid">KES 4,500</span></p>
                        <p><strong>Courier:</strong> <span class="paid">John Mwangi</span></p>
                    </div>

                    <div class="product-list">
                    <div className="div3">
                    <table id="listTable" aria-describedby="listInstructions">
                        <caption id="listInstructions">ORDERED ITEMS.</caption>
                        <thead>
                        <tr>
                            <th className="th1">Item name</th>
                            <th className="th2">Qty</th>
                            <th className="th3">Size</th>
                            <th className="th4">Color</th>
                            <th className="th5">Brand</th>
                            <th className="th6">Actions</th>
                        </tr>
                        </thead>
                        <tbody id="listBody">
                                {retailers.map((shop, index) => (
                            <tr
                                key={index}
                                className="border-b border-slate-100 transition hover:bg-slate-50"
                            >
                                <td className="px-4 py-4 font-semibold text-slate-700">
                                {shop.name}
                                </td>
                                <td className="px-4 py-4">{shop.price}</td>
                                <td className="px-4 py-4">{shop.stock}</td>
                                <td className="px-4 py-4">{shop.location}</td>
                                <td className="px-4 py-4">{shop.delivery}</td>
                                <td className="px-4 py-4">
                                <button className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                                    Order Now
                                </button>
                                </td>
                            </tr>
                            ))}
                        </tbody>
                    </table>
                    </div>
                    </div>
                </div>
            </section>

            {/** ORDER STATUS TIMELINE */}
            <section class="timeline-section">
                <h2>Order Status</h2>
                <div class="timeline">
                    <div class="step active">Order Placed</div>
                    <div class="step">Payment Confirmed</div>
                    <div class="step">Processed & Packed</div>
                    <div class="step">Shipped</div>
                    <div class="step">Out for Delivery</div>
                    <div class="step">Delivered</div>
                </div>
                <div class="progress-bar">
                    <div class="progress" id="progress"></div>
                </div>
            </section>

            {/** LIVE TRACKING */}
            <section class="live-tracking">
                <h2>Live Tracking</h2>
                <div class="tracking-container">
                    <div class="map-placeholder">
                        🚚 Live Map Tracking (Google Maps API can be integrated here)
                    </div>
                    <div class="delivery-info">
                        <p><strong>Estimated Delivery:</strong> Today 4:30 PM</p>
                        <p><strong>Delivery Agent:</strong> John Mwangi</p>
                        <button class="call-btn">Call</button>
                        <button class="message-btn">Message</button>
                    </div>
                </div>
            </section>

            {/**DELIVERY ACTIONS */}
            <section class="delivery-actions">
                <h2>Delivery Instructions</h2>
                <button>Change Address</button>
                <button>Reschedule Delivery</button>
                <button>Leave at Doorstep</button>
            </section>

            {/**POST DELIVERY */}
            <section class="post-delivery">
                <h2>After Delivery</h2>
                <button>Mark as Received</button>
                <button>Rate Delivery</button>
                <button>Request Return / Refund</button>
                <button>Download Invoice</button>
                <button>Write Review</button>
            </section>

            {/**SUPPORT */}
            <section class="support-section">
                <h2>Need Help?</h2>
                <button>Live Chat</button>
                <button>Call Support</button>
                <button>Report Issue</button>
            </section>
    </>
    );
}

export default OrderTrack