import ReviewsCard from "../../Components/Cards/ReviewsCard";
function ReviewsGrid(){
    const reviews = [
        {
            id: 1,
            num: 1,
            image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
            name: "Jane K.",
            location: "Nairobi, Kenya",
            rate: 5.0,
            comment: "Amazing platform! I found everything i needed quickly and the AR try-on feature is fantastic!"
        },
        {
            id: 2,
             num: 2,
            image: "https://images.unsplash.com/photo-1542838132-92c53300491e",
            name: "Mark L.",
            location: "Mombasa, Kenya",
            rate: 4.8,
            comment: "Fast delivery and excellent product quality. I love the smart recommendation!"
        },
        {
            id: 3,
             num: 3,
            image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
            name: "Sarah M.",
            location: "Kisumu, Kenya",
            rate: 4.9,
            comment: "The platform makes shopping so easy. The retailer portal is great for sellers too!"
        },
        {
            id: 4,
             num: 4,
            image: "https://images.unsplash.com/photo-1542838132-92c53300491e",
            name: "David O.",
            location: "Nakuru, Kenya",
            rate: 4.7,
            comment: "Love the deals & offers section. Never miss a promo again!"
        }
    ];
    return(
        <section class="testimonials">

            <div class="section-header">
                <h2>What Customers Say</h2>
                <p class="subtext">Real feedback from shoppers using TradePulse</p>
            </div>

            <div class="testimonial-grid">
                {reviews.map((review) => (
                    <ReviewsCard
                        key={review.id}
                        num={review.num}
                        image={review.image}
                        name={review.name}
                        location={review.location}
                        rate={review.rate}
                        comment={review.comment}
                    />
                ))}
            </div>

</section>
    );
}

export default ReviewsGrid