import { Navigate, useNavigate } from "react-router-dom";
function ShopCard({name, location, rating, image, distance}){
  const navigate = useNavigate();
  return(
      <div className="shop-card">
            <img src={image} style={{
          width: "100%",
          height: "150px",
          objectFit: "cover",
        }}/>
            <h3>{name}</h3>
            <span>{location}</span>
            <p className="shop-meta">⭐ {rating} • {distance} away</p>


            <div className="shop-actions">
                <button className="primary-btn" onClick={() =>navigate("/Shop")}>Explore Store</button>
                <button className="secondary-btn">View Live Stock</button>
                <button className="secondary-btn">Smart Deals</button>
                <button className="outline-btn">Customer Support</button>
                <button className="follow-btn">Follow Shop</button>
            </div>
        </div>
  );
}

export default ShopCard