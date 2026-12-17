import {  useNavigate } from "react-router-dom";
function FeaturedCard({tag, image, name, rating, num, location, bestIn, meta2}){
    const navigate = useNavigate();
    return(
        <div class="stakeholder-card">
                <div class="verified-badge">✔ {tag}</div>
                <img src={image} alt="Retailer 1 Logo" style={{
          width: "100%",
          height: "150px",
          objectFit: "cover",
        }}/>
                <h3>{name}</h3>
                <p class="meta">⭐ {rating} Rating • {num} Products</p>
                <p class="location">📍 {location}</p>
                <p class="trending">🔥 {bestIn}</p>
                <div class="stakeholder-actions">
                    <button class="primary" onClick={() => navigate("/ShopPage")}>Visit Store</button>
                    <button class="secondary">{meta2}</button>
                    <button class="outline">Compare</button>
                    <button class="follow">Follow</button>
                </div>
            </div>
    );
}

export default FeaturedCard