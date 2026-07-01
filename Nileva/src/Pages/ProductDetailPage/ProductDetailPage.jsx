import React, { useState, useRef } from "react";
import "./ProductDetailPage.css";
import { useParams } from "react-router-dom";
import products from "../../data/products";
import { useNavigate } from "react-router-dom";
import NegotiateModal from "../../Components/Modals/Negotiate/NegotiateModal.jsx";
import reviews from "../../data/reviews.js";
import nearbyShops from "../../data/nearbyShops.js";
import similarProducts from "../../data/similarProducts.js";

function ProductDetailPage() {

  const navigate = useNavigate();

   const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return <h2>Product Not Found</h2>;
  }
  const productImages = [
    "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200&auto=format&fit=crop",
  ];

  const [selectedImage, setSelectedImage] = useState(productImages[0]);
  const [currentLocation, setCurrentLocation] = useState("");
const [showLocationPanel, setShowLocationPanel] = useState(false);
const [searchLocation, setSearchLocation] = useState("");

  const renderStars = (rating) => {
    return "⭐".repeat(rating);
  };

   const [quantity, setQuantity] = useState(0);
    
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

      const shopsRef = useRef(null);

      const handleBuyNow = () => {
    shopsRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  };

const getCurrentLocation = () => {
  if (!navigator.geolocation) {
    alert("Geolocation is not supported by your browser.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;

      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
        );

        const data = await response.json();

        const locationName =
          data.address.city ||
          data.address.town ||
          data.address.village ||
          data.address.county ||
          "Unknown Location";

        const country = data.address.country || "";

        setCurrentLocation(`${locationName}, ${country}`);
      } catch (error) {
        console.error("Location lookup failed:", error);

        setCurrentLocation(
          `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`
        );
      }
    },
    (error) => {
      console.error(error);
      alert("Unable to retrieve your location.");
    }
  );
};
  

  
const handleChangeLocation = () => {
  setShowLocationPanel(true);
  getCurrentLocation();
};

const handleLocationSearch = () => {
  if (!searchLocation.trim()) {
    alert("Please enter a location");
    return;
  }
};

  const [showNegotiation, setShowNegotiation] =
  useState(false);

  const [selectedProduct, setSelectedProduct] =
  useState(null);

  return (
    <>
    <div className="product-page-overlay">
      <div className="product-page-container">

        {/* Product Main Section */}
        <div className="product-main-section">

          {/* Product Images */}
          <div className="product-image-section">

            <img
              src={selectedImage}
              alt="Main Product"
              className="main-product-image"
            />

            <div className="thumbnail-container">
              {productImages.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`Thumbnail ${index + 1}`}
                  className={`thumbnail-image ${
                    selectedImage === image ? "active-thumbnail" : ""
                  }`}
                  onClick={() => setSelectedImage(image)}
                />
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="product-info-section">

            <span className="product-brand">
              TradePulse Verified
            </span>

            <h1>{product.name}</h1>

            <div className="rating-row">
              <span> {"⭐".repeat(product.rating)}</span>
              <span>(245 Reviews)</span>
            </div>

            <h2 className="product-price">
              {product.price}
            </h2>

            <p className="product-description">
             {product.description}
            </p>

            <div className="product-features">
              <div>✔ 16GB RAM</div>
              <div>✔ 1TB SSD</div>
              <div>✔ Intel Core i7</div>
              <div>✔ 15.6 inch Full HD Display</div>
            </div>

            {/* Action Buttons */}
            <div className="action-buttons">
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
              <button
                className="secondary-btn"
                onClick={handleBuyNow}
              >
                Buy Now
              </button>

              <button
                className="outline-btn"
                onClick={() => alert("Added to wishlist")}
              >
                Wishlist
              </button>

              <button
                className="outline-btn"
                onClick={() => alert("Compare feature coming soon")}
              >
                Compare
              </button>

              <button
                className="outline-btn"
                onClick={() => alert("Compare feature coming soon")}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Nearby Shops */}
        <div className="section-card"  ref={shopsRef}>

          <div className="section-header">
            <h2>SHOPPING FROM: </h2>
            <button  onClick={handleChangeLocation}>Change Location</button>
            { showLocationPanel && ( 
              <div className="location-panel"> 
              <h3>Your Shopping Location</h3> 
              
              <p style={{fontSize:"20px", marginTop:"20px"}}> Current Location: {currentLocation || "Detecting location..."} </p> 
              
              <div style={{display:"flex", flexDirection:"row", gap:"20px", justifyContent:"center"}}> 
                <div style={{ marginTop: "20px" }}>
                <label
                  htmlFor="shopping-location"
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "bold"
                  }}
                >
                  Select Shopping Location
                </label>

                <select
                  id="shopping-location"
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "5px",
                    border: "1px solid #ccc"
                  }}
                >
                  <option value="">Choose a location</option>
                  <option value="Nairobi">Nairobi</option>
                  <option value="Mombasa">Mombasa</option>
                  <option value="Kisumu">Kisumu</option>
                  <option value="Nakuru">Nakuru</option>
                  <option value="Eldoret">Eldoret</option>
                  <option value="Bungoma">Bungoma</option>
                  <option value="Kakamega">Kakamega</option>
                </select>
              </div>
              <input type="text" 
                placeholder="Search another location..." 
                value={searchLocation} 
                onChange={(e) => setSearchLocation(e.target.value)}
                style={{height:"40px", marginTop:"50px"}} /> 
                
                <button onClick={handleLocationSearch} 
                   style={{height:"40px", marginTop:"50px"}}> 
                     Search 
                </button> 
              </div> 
              
            </div>
           )}
            <button>Refresh Location</button>
          </div>

          <div className="table-container">

            <table>

              <thead>
                <tr>
                  <th>Shop Name</th>
                  <th>Distance</th>
                  <th>Price</th>
                  <th>Available Quantity</th>
                  <th>Negotiate</th>
                  <th>Checkout</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {nearbyShops.map((shop) => (
                  <tr key={shop.id}>
                    <td>{shop.shop}</td>
                    <td>{shop.distance}</td>
                    <td>{shop.price}</td>
                    <td>{shop.quantity}</td>
                    <td>
                      <button className="visit-btn1"  onClick={() => {
                          setSelectedProduct(product);
                          setShowNegotiation(true);
                        }}>
                        Negotiate
                      </button>
                    </td>
                    <td>
                      <button  onClick={() => navigate("/checkout")} className="visit-btn1">
                        Checkout
                      </button>
                    </td>

                    <td>
                      <button onClick={() => navigate("/shop")} className="visit-btn">
                        Visit Shop
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>

          </div>
        </div>

         {/* Similar Products */}
        <div className="section-card">

          <div className="section-header">
            <h2>Frequently Bought Together</h2>
            <button>View More</button>
          </div>

          <div className="similar-products-grid">
            {similarProducts.map((item) => (
              <div
                key={item.id}
                className="similar-product-card"
              >
                <img
                  src={item.image}
                  alt={item.name}
                />

                <h4>{item.name}</h4>

                <p>{item.price}</p>

                <button>
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews Section */}
        <div className="section-card">

          <div className="section-header">
            <h2>Customer Reviews</h2>
            <button>Write Review</button>
          </div>

          <div className="reviews-grid">
            {reviews.map((review) => (
              <div key={review.id} className="review-card">

                <div className="review-top">
                  <h4>{review.name}</h4>
                  <span>{renderStars(review.rating)}</span>
                </div>

                <p>{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
    <NegotiateModal
      isOpen={showNegotiation}
      onClose={() =>
        setShowNegotiation(false)
      }
      product={selectedProduct}
    />
    </>
  );
}

export default ProductDetailPage;