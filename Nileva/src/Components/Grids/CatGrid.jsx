import { useNavigate } from 'react-router-dom';
import CatCard from "../../Components/Cards/CatCard";
function CatGrid(){

    const navigate = useNavigate();
    const cats=[
        {
            id: 1,
            image:"https://images.unsplash.com/photo-1542838132-92c53300491e",
            name: "Electronics",
            products: "3,200+ Products",
            shopmeta1: "Browse",
            shopmeta2: "Top Deals",
            shopmeta3: "Compare"
        },
        {
             id: 2,
            image:"https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
            name: "Groccery",
            products: "2,100+ Products",
            shopmeta1: "Shop Now",
            shopmeta2: "Fresh Deals",
            shopmeta3: "Nearby Shops"
        },
        {
             id: 3,
            image:"https://images.unsplash.com/photo-1542838132-92c53300491e",
            name: "Home & Kitchen",
            products: "1,900+ Products",
            shopmeta1: "Browse",
            shopmeta2: "Best Seller",
            shopmeta3: "Bundles"
        },
        {
             id: 4,
            image:"https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
            name: "Beauty",
            products: "1,300+ Products",
            shopmeta1: "Browse",
            shopmeta2: "Trending",
            shopmeta3: "AR TRY-ON"
        },
        {
             id: 5,
            image:"https://images.unsplash.com/photo-1542838132-92c53300491e",
            name: "Phones",
            products: "900+ Products",
            shopmeta1: "Explore",
            shopmeta2: "Compare",
            shopmeta3: "Latest Model"
        }
    ];
    return(
        <section class="categories">
        <div class="section-header">
            <h2>Top Categories</h2>
            <button className="view-all-categories" onClick={() => navigate("/categories")}>View All Categories</button>
        </div>
        <div class="category-grid">
            {cats.map((cat) => (
                <CatCard
                key={cat.id}
                image={cat.image}
                name={cat.name}
                product={cat.products}
                meta1={cat.shopmeta1}
                meta2={cat.shopmeta2}
                meta3={cat.shopmeta3}
                />
            ))}
        </div>
        </section>
    );
}

export default CatGrid