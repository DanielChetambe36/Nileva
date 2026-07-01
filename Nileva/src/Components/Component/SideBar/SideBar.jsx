import "./SideBar.css"
function SideBar({ sidebarOpen }){
    return(
        <aside className= {`sidebar2 ${sidebarOpen ? "open" : ""}`}>
          <div className="navHeader">
          <div className="logo">
            <button className="hamburger">
              ☰  
            </button>
            Trade<span>Pulse</span>
            </div>
          </div>

          <div className="scrollView">
          <div class="menu-section">
                <h4>Core Shopping</h4>
                <ul>
                    <li><a href="/home"  class="active">🏠 Home</a></li>
                    <li><a href="/shop">🛍️ Shop </a> </li>
                    <li><a href="/agent">🔍 Smart Search</a></li>
                    <li><a href="/orders">🧾My Orders</a></li>
                    <li><a href="/wishlist">❤️ Wishlist</a></li>
                    <li><a href="/messages">🔔 Notifications</a></li>
                    <li><a href="/grid">📍 Shops Near You</a></li>
                </ul>
            </div>

            <div class="menu-section">
                <h4>Personalized & Smart</h4>
                <ul>
                    <li><a href="/recently-viewed">⭐ Recently Viewed</a></li>
                    <li><a href="/addresses">📌 Saved Addresses</a></li>
                    <li><a href="/payment-methods">💳 Payment Methods</a></li>
                    <li><a href="/track-order">📦 Track My Order</a></li>
                    <li><a href="/recom">🎯 Recommended</a></li>
                    <li><a href="/buy-again">🛒 Buy Again</a></li>
                    <li><a href="/purchase-history">🧾 Purchase History</a></li>
                    <li><a href="/downloads">⬇️ Downloads</a></li>
                    <li><a href="/likes">👍 Liked Products</a></li>
                    <li><a href="/subscriptions">🤟 Subscriptions</a></li>
                    <li><a href="/shorts">🎬 Shorts</a></li>
                </ul>
            </div>

            <div class="menu-section">
                <h4>Deals & Discovery</h4>
                <ul>
                    <li><a href="/deals">💸 Deals & Promotions</a></li>
                    <li><a href="/coupons">🏷️ Coupons</a></li>
                    <li><a href="/brands">🏪 Top Brands</a></li>
                    <li><a href="/flash-sales">📅 Flash Sales</a></li>
                    <li><a href="/gridcart"> Top Categories</a></li>
                    <li><a href="/trend">📈 Trending Products</a></li>
                    <li><a href="/featured"> Featured Retailers and Suppliers</a></li>
                    <li><a href="/service"> Nileva Smart Services</a></li>
                    <li><a href="/review"> Customers Reviews</a></li>
                    <li><a href="/blog">🧾 Latest Articles</a></li>
                </ul>
            </div>

            <div class="menu-section">
                <a href="/settings"><h4>Acount settings</h4></a>
            </div>
            </div>
      </aside>
    );
}

export default SideBar