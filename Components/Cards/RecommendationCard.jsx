function RecommendationCard({tag, image, name, reason, rating, reviews, price1, price2, stock, delivery, meta1, meta2}){
    return(
        <div class="product-card">
                    <div class="ai-badge">{tag}</div>
                    <img src={image} alt="Product" style={{
          width: "100%",
          height: "150px",
          objectFit: "cover",
        }}/>

                    <h3>{name}</h3>

                    <p class="reason">
                        {reason}
                    </p>

                    <p class="rating">⭐ {rating} ({reviews} reviews)</p>

                    <p class="price">
                        <span class="new-price">${price1}</span>
                        <span class="old-price">${price2}</span>
                    </p>

                    <p class="stock">🟢 {stock} • 🚚 {delivery}</p>

                    <div class="product-actions">
                        <button class="primary">Add to Cart</button>
                        <button class="secondary">{meta1}</button>
                        <button class="outline">{meta2}</button>
                        <button class="wishlist">♡</button>
                    </div>
                </div>
    );
}

export default RecommendationCard