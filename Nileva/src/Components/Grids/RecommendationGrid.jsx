import RecommendationCard from "../../Components/Cards/RecommendationCard";
function RecommendationGrid(){
    const recoms = [
        {
            id: 1,
            tag: "AI Pick",
            image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
            name: "Wireless Earbuds Pro",
            reason: "Because You Viewed Bluetooth Speaker",
            rating: 4.7,
            reviews: 820,
            price1: 75,
            price2: 95,
            stock: "In Stock",
            delivery: "Same Day Delivery",
            meta1: "Quick View",
            meta2: "Compare"
        },
        {
            id: 2,
            tag: "Popular Near You",
            image: "https://images.unsplash.com/photo-1542838132-92c53300491e",
            name: "Smart Fitness Band",
            reason: "Trending in Nairobi this week",
            rating: 4.6,
            reviews: 540,
            price1: 60,
            price2: 75,
            stock: "Limited Stock",
            delivery: "",
            meta1: "View Similar",
            meta2: "Bundle Offer"
        },
        {
            id: 3,
            tag: "Frequently Bought Together",
            image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
            name: "Laptop Cooling pad",
            reason: "Often purchased with Gaming Laptops",
            rating: 4.5,
            reviews: 310,
            price1: 30,
            price2: 35,
            stock: "In Stock",
            delivery: "",
            meta1: "Add Bundle",
            meta2: "View Shop"
        },
        {
            id: 4,
            tag: "Smart Upgrade",
            image: "https://images.unsplash.com/photo-1542838132-92c53300491e",
            name: "4K Smart TV 55",
            reason: "Upgrade from your previous purchase",
            rating: 4.9,
            reviews: 1240,
            price1: 690,
            price2: 750,
            stock: "Almost Sold Out",
            delivery: "",
            meta1: "Compare",
            meta2: "AR Preview"
        }
    ];
    return(
        <section class="recommendations">

            <div class="section-header">
                <h2>Recommended For You</h2>
                <p class="recommendation-sub">
                    Based on your browsing, purchases & nearby trends
                </p>
                <button class="refresh-btn">Refresh Suggestions</button>
            </div>

            <div class="product-grid">
                    {recoms.map((recom) => (
                        <RecommendationCard
                            key={recom.id}
                            tag={recom.tag}
                            name={recom.name}
                            image={recom.image}
                            reason={recom.reason}
                            rating={recom.rating}
                            review={recom.reviews}
                            price1={recom.price1}
                            price2={recom.price2}
                            stock={recom.stock}
                            delivery={recom.delivery}
                            meta1={recom.meta1}
                            meta2={recom.meta2}
                        />
                    ))}
            </div>
</section>
    );
}

export default RecommendationGrid