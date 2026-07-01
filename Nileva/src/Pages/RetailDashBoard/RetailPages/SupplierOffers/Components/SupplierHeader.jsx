
function SupplierHeader() {
  return (
    <header className="topbar">
      <div className="brand">
        <div className="logo" style={{marginLeft:"10px", marginRight:"10px"}}>SR</div>
        <div className="title">Smart Retail-- Supplier Offers</div>
      </div>

      <nav className="nav-search">
        <div className="categories" aria-hidden>
            <button className="chip">Home</button>
            <button className="chip">Deals</button>
            <button className="chip">Wishlist</button>
            <button className="chip">Create Order List</button>
        </div>
      

      <div className="search-wrap">
        <div className="search">
          <input placeholder="Search supplier products..." />
          <div style={{display:"flex", flexDirection:"row"}}>
            <button className="filter-btn">Filters</button>
            <button className="filter-btn">Advanced</button>
            <button className="filter-btn" title="Voice search">🎤</button>
          </div>
        </div>
      </div>

      <div className="top-actions" style={{display:"flex", flexDirection:"column", marginLeft:"80px"}}>
        <button className="btn">Login / Sign Up</button>
        <button className="btn">Supplier Portal</button>

        <button className="btn">
          Cart (0)
        </button>
      </div>
      </nav>
    </header>
  );
}

export default SupplierHeader;