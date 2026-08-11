import { useState } from "react";
import "./PulseCard.css";
import BulkOrderModal from "../../Components/Modals/BulkOrder/BulkOrderModel";
import { useNavigate } from "react-router-dom";

function PulseCard({id,image, brand, rate, price, description, discount,condition, name,item}){
    const [quantity, setQuantity] = useState(0);
    const navigate = useNavigate();
    
      const increaseQty = () => {
        setQuantity(quantity + 1);
      };
    
      const decreaseQty = () => {
        if (quantity > 1) {
          setQuantity(quantity - 1);
        } else {
          setQuantity(0); // return to Add to Cart button
        }
      };

      const [selectedProduct, setSelectedProduct] = useState(null);
      const [showBulkOrder, setShowBulkOrder] = useState(false);
      const stars=(rating)=>{ return "★".repeat(rating)+"☆".repeat(5-rating);}; 
    return(
      <>
        <div
                key={id}
                className="product-card"
                style={{maxWidth: "380px", alignItems: "center", display: "flex", flexDirection:"column"}}>
                <div className="discount-badges" style={{ 
                        position: "absolute",
                        background:"#e63946",
                        top: "0px",
                        left: "0px",
                        color: "white",
                        padding: "4px 8px",
                        borderRadius: "6px",
                        display: "none",
                        fontSize: "12px"}}>{discount}% OFF</div>
                <div className="delivery-badges" style={{position: "absolute",
                          background: "#16c784",
                          top: "0px",
                          right: "0px",
                          color: "white",
                          padding: "4px 8px",
                          borderRadius: "6px",
                          fontSize: "12px"}}>{condition}</div>
               
                <img
                  src={image}
                  alt={name}
                />

                <h4 style={{marginBottom:"-15px"}}>{name}</h4>
                
                <div className="pcta" style={{display: "flex", flexDirection:"column", alignItems:"center"}}>
                <p id ="brandButton" style={{fontSize: "18px"}}> Brand:{brand}</p>
                  <div className="rating" style={{marginTop:"5px"}}>
                    {stars(rate)}
                  </div>
                <p style={{color: "#8e4903", fontSize:"18px", fontWeight:"700"}}>{price}</p>
                <button id="description" title="Click for more Detailes"  style={{fontWeight:"600", background:"#fff", marginBottom: "-10px"}} onClick={() => navigate(`/product/${item.id}`)}>{description}</button>
                </div>
                
            
                <div className="cta" style={{display: "flex", flexDirection:"row"}}>
                 <div>
                    {quantity === 0 ? (
                        <button id="action-btn" onClick={() => setQuantity(1)}>
                        Add to Cart
                        </button>
                    ) : (
                        <div className="qty-container">
                        <button onClick={decreaseQty}>−</button>

                        <input
                            type="number"
                            value={quantity}
                            readOnly
                        />

                        <button onClick={increaseQty}>+</button>
                        </div>
                    )}
                 </div>
                 <button id="action-btn">
                  ❤️
                </button>
                <button id="action-btn" onClick={() => {
                    setSelectedProduct(item);
                    setShowBulkOrder(true);
                  }}>Bulk Order</button>
                </div>
          </div>
          <BulkOrderModal
            isOpen={showBulkOrder}
            onClose={() => setShowBulkOrder(false)}
            product={selectedProduct}
          />
      </>
    );
}

export default PulseCard