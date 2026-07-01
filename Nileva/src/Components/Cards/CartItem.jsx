import React from "react";

function CartItem({ item, onChangeQty, onRemove }) {
  const discountPercent = Math.round(
    ((item.oldPrice - item.price) / item.oldPrice) * 100
  );

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} />

      <div className="item-info">
        <h4>{item.name}</h4>
        <p>Seller: {item.seller}</p>

        <div>
          <span className="price">KES {item.price}</span>
          <span className="old-price">KES {item.oldPrice}</span><br></br>
          <span className="discount">{discountPercent}% OFF</span>
        </div>

        <div className="quantity-control">
          <button onClick={() => onChangeQty(item.id, -1)}>-</button>
          <span className="qty">{item.qty}</span>
          <button onClick={() => onChangeQty(item.id, 1)}>+</button>
        </div>

        <div className="stock-warning">
          Only {item.stock} left in stock
        </div>

        <div className="delivery">
          Delivery by {item.delivery}
        </div>

        <button onClick={() => onRemove(item.id)}>Remove</button>
        <button>Move to Wishlist</button>
      </div>
    </div>
  );
}

export default CartItem;