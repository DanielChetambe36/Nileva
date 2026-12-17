function ReviewsCard({image, name, location, rate, comment, num}){
    return(
         <div class="testimonial-card">
            <img src= {image} alt= {"Customer " + num} class="avatar" style={{
          width: "80%",
          height: "150px",
          objectFit: "cover",
        }}/>
            <h3>{name}</h3>
            <p class="location">{location}</p>
            <p class="rating">⭐ {rate}</p>
            <p class="testimonial-text">{comment}</p>
            <button class="cta">Write a Review</button>
        </div>
    );
}

export default ReviewsCard