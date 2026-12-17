import FeaturedCard from "../../Components/Cards/FeaturedCard";
function FeaturedGrid(){
    const featured = [
        {
            id: 1,
            tag: "Verified",
            image: "https://images.unsplash.com/photo-1542838132-92c53300491e",
            name: "Urban Electronics",
            rating: 4.8,
            num: 250,
            location: "Nairobi, Kenya",
            bestIn: "Top-selling elecronics",
            meta1: "Visit Store",
            meta2: "View Deals",
        },
        {
             id: 2,
            tag: "",
            image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
            name: "Fashion Hub",
            rating: 4.6,
            num: 180,
            location: "Mombasa, Kenya",
            bestIn: "Trending Fashion Items",
            meta1: "Visit Store",
            meta2: "Top Sellers"
        },
        {
             id: 3,
            tag: "Verified",
            image: "https://images.unsplash.com/photo-1542838132-92c53300491e",
            name: "Global Tech Supplies",
            rating: 4.7,
            num: 500,
            location: "Nairobi, Kenya",
            bestIn: "Electronics & Accessories",
            meta1: "Contact Supplier",
            meta2: "View Catalog"
        },
        {
             id: 4,
            tag: "",
            image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
            name: "Fresh Foods Ltd",
            rating: 4.5,
            num: 350,
            location: "Kisumu, Kenya",
            bestIn: "Groceries & Perishables",
            meta1: "Contact Supplier",
            meta2: "View catalog"
        }
    ];
    return(
        <section class="stakeholders">

        <div class="section-header">
            <h2>Featured Retailers & Suppliers</h2>
            <button class="view-all-stakeholders">View All</button>
        </div>

        <div class="stakeholder-grid">
            {featured.map((feature) => (
                <FeaturedCard
                    key={feature.id}
                    tag={feature.tag}
                    image={feature.image}
                    name={feature.name}
                    rating={feature.rating}
                    num={feature.num}
                    location={feature.location}
                    bestIn={feature.bestIn}
                    meta2={feature.meta2}
                />
            ))}
        </div>

</section>
    );
}

export default FeaturedGrid