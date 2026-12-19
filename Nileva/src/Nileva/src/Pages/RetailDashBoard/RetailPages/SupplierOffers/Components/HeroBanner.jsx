import CountDown from "../../../../../Components/Component/CountDown/CountDown";
function HeroBanner() {
  return (
    <div className="hero">
      <div className="banner">
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
        <div className="flash">FLASH SALE 40% OFF</div>
        <div style={{textAlign:"right"}}><small>Ends in <span><CountDown/></span></small></div>
      </div>

      <h1>Buy from your trusted suppliers —
        curated offers just for retailers</h1>
      <p>Suppliers' exclusive promotions, bulk deals and retailer-only discounts. Browse products the same way customers do — with supplier context and order forms available.</p>
      <div className="ctas">
        <button className="btn shop">Shop Now</button>
        <button className="btn deals"> Explore Deals</button>
      </div>

      <div style={{marginTop:"8px", color:"var(--muted)"}}>Personalized for: <strong>Local Shop</strong></div>
    </div>

    <aside className="side">
      <button className="ar-btn">Enter AR Shopping</button>
      <div style={{marginTop:"12px"}}>
        <h4 style={{margin:"0 0 8px 0", color:"#050505"}}>Quick Links</h4>
        <div style={{display:"flex", flexDirection:"column", gap:"8px"}}>
          <button className="btn">Supplier Live Sessions</button>
          <button className="btn">Payment & Installments</button>
          <button className="btn">Submit USSD Order</button>
        </div>
      </div>
    </aside>
    </div>
  );
}

export default HeroBanner;