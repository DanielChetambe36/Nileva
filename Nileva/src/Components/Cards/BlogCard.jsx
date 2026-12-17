function BlogCard({image, num, cat, blogger, date, time, description}){
    return(
         <div class="blog-card">
            <img src={image} alt= {"Blog " + num} style={{
          width: "80%",
          height: "150px",
          objectFit: "cover",
          borderRadius: "5px",
        }}/>
            <h3>{cat}</h3>
            <p class="meta">By <strong>{blogger}</strong> • {date} • {time} min read</p>
            <p class="excerpt">{description}</p>
            <div class="blog-actions">
                <button class="primary">Read More</button>
                <button class="outline">Share</button>
            </div>
        </div>
    );
}

export default BlogCard