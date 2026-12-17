function BrandCard({tag, image, name, num, rate, reason,meta1, meta2}){
    return(
         <div class="brand-card">
            <div class="brand-badge">{tag}</div>
            <img src={image} alt= {name + " Logo"} style={{
          width: "100%",
          height: "150px",
          objectFit: "cover",
        }}/>
            <h3>{name}</h3>
            <p class="brand-meta">{num}+ Products • ⭐ {rate} Rating</p>
            <p class="brand-trend">🔥 {reason}</p>

            <div class="brand-actions">
                <button class="primary">Visit Store</button>
                <button class="secondary">{meta1}</button>
                <button class="outline">{meta2}</button>
                <button class="follow">Follow</button>
            </div>
        </div>
    );
}

export default BrandCard