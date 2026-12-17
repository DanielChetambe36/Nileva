function TrendingCard({type, image, name, rating, reviews, views, price1, price2, reason, stock, meta1, meta2}){
    return(
        <div class="product-card">
            <div class="trending-badge">🔥 {type}</div>
            <img src={image} alt="Product"  style={{
          width: "100%",
          height: "150px",
          objectFit: "cover",
        }}/>

            <h3>{name}</h3>

            <p class="rating">⭐ {rating} ({reviews}, reviews)</p>
            <p class="viewing">👀 {views} people viewing now</p>

            <p class="price">
                <span class="new-price">${price1}</span>
                <span class="old-price">${price2}</span>
            </p>

            <p class="ai-reason">{reason}</p>
            <p class="stock">🟢 {stock}</p>

            <div class="product-actions">
                <button class="primary">Add to Cart</button>
                <button class="secondary">{meta1}</button>
                <button class="outline">{meta2}</button>
                <button class="wishlist">♡</button>
            </div>
        </div>
    );
}

export default TrendingCard