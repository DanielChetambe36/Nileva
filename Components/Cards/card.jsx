import React, { useState } from "react";
function card ({ p, onQuickView, addToCart }){

     const formatNumber = (n) =>{ return n.toLocaleString('en-KE'); }

      const [selectedProduct, setSelectedProduct] = useState(null);
    
    return(
    <div>

      <div className="img" aria-hidden="true">{p.img}</div>
      <div id="div41"> 
          <div id="div42">{p.title}</div>
          <div className="tag">{p.tags}</div>
      </div>
        <div className="meta">
            <div><span class="price">KES ${formatNumber(p.price)}</span> <span class="old-price">KES ${formatNumber(p.old)}</span></div>
          <div className="muted">⭐ {p.rating}</div>
        </div>
        <div id="div43">{p.desc}</div>
        <div className="actions">
          <button class="small-btn quick-view" onClick={onQuickView}>Quick view</button>
          <button className="small-btn add" onClick={()=>addToCart(p)} >Add</button>
          <button className="small-btn wishlist">♡</button>
        </div>

              {selectedProduct && (
                <QuickViewModal
                  product={selectedProduct}
                  onClose={() => setSelectedProduct(null)}
                />
              )}

    </div>
    );
}

export default card
