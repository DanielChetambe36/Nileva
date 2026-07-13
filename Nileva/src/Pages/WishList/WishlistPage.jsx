import { useState } from "react";
import "./wishlist.css";

function WishlistPage() {
  const [wishlist, setWishlist] = useState([
    {
      id: 1,
      name: "SmartPhone X Pro",
      price: 450,
      image: "/images/phone.jpg",
      stock: 12,
    },
    {
      id: 2,
      name: "Wireless Headphones",
      price: 120,
      image: "/images/headphones.jpg",
      stock: 8,
    },
    {
      id: 3,
      name: "Smart Watch Series 6",
      price: 180,
      image: "/images/watch.jpg",
      stock: 5,
    },
    {
      id: 4,
      name: "Smart Watch Series 9",
      price: 680,
      image: "/images/watch.jpg",
      stock: 10,
    },
    {
      id: 5,
      name: "Smart Watch Series 11",
      price: 780,
      image: "/images/watch.jpg",
      stock: 15,
    },
  ]);

  const removeItem = (id) => {
    setWishlist(wishlist.filter((item) => item.id !== id));
  };

  const addToCart = (item) => {
    alert(`${item.name} added to cart!`);
  };

  return (
    <div className="wishlist-container">
      <h2 className="title">My Wishlist</h2>

      {wishlist.length === 0 ? (
        <div className="empty">
          <h3>Your wishlist is empty 💔</h3>
          <p>Start adding items you love!</p>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map((item) => (
            <div className="wishlist-card" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className="details">
                <h3>{item.name}</h3>
                <p className="price">KSh {item.price}</p>
                <p className="stock">
                  {item.stock > 0 ? "In Stock" : "Out of Stock"}
                </p>

                <div className="actions">
                  <button
                    className="cart-btn"
                    onClick={() => addToCart(item)}
                  >
                    Add to Cart
                  </button>

                  <button
                    className="remove-btn"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default WishlistPage