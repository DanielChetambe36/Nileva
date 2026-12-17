
import TrendingCard from "../../Components/Cards/TrendingCard";
function TrendingGrid(){
    const trending =[
        {
            id: 1,
            type: "#1 Trending",
            image:"https://images.unsplash.com/photo-1542838132-92c53300491e",
            name: "Smart Watch Series 9",
            rating: 4.5,
            reviews: 1240,
            views: 27,
            price1: 220,
            price2: 260,
            reason: "Recommended because its popular in your area",
            stock: "In Stock",
            meta1: "Quick View",
            meta2: "Compare"
        },
        {
            id: 2,
            type: "#1 Fast Rising",
            image:"https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
            name: "Gaming HeadSet Pro",
            rating: 4.6,
            reviews: 860,
            views: 19,
            price1: 95,
            price2: 100,
            reason: "Trending among tech lovers",
            stock: "Limited Stock",
            meta1: "Quick View",
            meta2: "View Shop"
        },
        {
            id: 3,
            type: "Popular Choice",
            image:"https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
            name: "Fashion BackPack",
            rating: 4.7,
            reviews: 540,
            views: 34,
            price1: 45,
            price2: 60,
            reason: "Frequently bought with sneakers",
            stock: "Almost Sold Out",
            meta1: "Bundle Offer",
            meta2: "AR Preview"
        },
        {
            id: 4,
            type: "Hot Deal",
            image:"https://images.unsplash.com/photo-1542838132-92c53300491e",
            name: "Bluetooth Speaker",
            rating: 4.5,
            reviews: 720,
            views: 15,
            price1: 70,
            price2: 100,
            reason: "High demand this week",
            stock: "In Stock",
            meta1: "Quick View",
            meta2: "Compare"
        }
    ];
    return(
         <section class="trending">

    <div class="section-header">
        <h2>Trending Products</h2>
        <button class="view-all-trending">View All</button>
    </div>

    <div class="product-grid">
            {trending.map((trend) =>(
                <TrendingCard
                    key={trend.id}
                    type={trend.type}
                    image={trend.image}
                    name={trend.name}
                    rating={trend.rating}
                    reviews={trend.reviews}
                    views={trend.views}
                    price1={trend.price1}
                    price2={trend.price2}
                    reason={trend.reason}
                    stock={trend.stock}
                    meta1={trend.meta1}
                    meta2={trend.meta2}
                />
            ))}
    </div>

</section>

    );
}

export default TrendingGrid