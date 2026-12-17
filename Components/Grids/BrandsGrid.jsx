import { useNavigate } from 'react-router-dom';
import BrandCard from "../../Components/Cards/BrandCard";
function BrandsGrid(){
    const navigate = useNavigate();
    const brands=[
        {
            id: 1,
            tag: "Official Store",
            image:"https://images.unsplash.com/photo-1542838132-92c53300491e",
            name: "Samsung",
            num: 1200,
            rate: 4.8,
            reason: "Trending in Electronics",
            meta1: "View Deals",
            meta2: "Compare",
        },
        {
            
            id: 2,
            tag: "",
            image:"https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
            name: "Tecno",
            num: 800,
            rate: 4.5,
            reason: "Fast Growing",
            meta1: "Latest Phones",
            meta2: "Compare",
        },
        {
            
            id: 3,
            tag: "Premium",
            image:"https://images.unsplash.com/photo-1542838132-92c53300491e",
            name: "Apple",
            num: 600,
            rate: 4.9,
            reason: "High Demand",
            meta1: "New Arrivals",
            meta2: "Compare",
        },
        {
            
            id: 4,
            tag: "",
            image:"https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
            name: "Nike",
            num: 950,
            rate: 4.7,
            reason: "Trending in Fashion",
            meta1: "Top Sellers",
            meta2: "AR Try-On"
        },
        {
            
            id: 5,
            tag: "",
            image:"https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
            name: "LG",
            num: 720,
            rate: 4.6,
            reason: "Home Appliances",
            meta1: "Best Deals",
            meta2: "Compare"
        },
        {
            
            id: 6,
            tag: "",
            image:"https://images.unsplash.com/photo-1542838132-92c53300491e",
            name: "Nestle",
            num: 1500,
            rate: 4.4,
            reason: "Popular in Groceries",
            meta1: "Fresh Offers",
            meta2: "Nearby Shops"
        }
    ];
    return(
         <section class="brands">

            <div class="section-header">
                <h2>Top Brands</h2>
                <button class="view-all-brands" onClick={() => navigate("/brands")}>View All Brands</button>
            </div>

            <div class="brand-grid">
                    {brands.map((brand) =>(
                        <BrandCard
                            key={brand.id}
                            tag={brand.tag}
                            image={brand.image}
                            name={brand.name}
                            num={brand.num}
                            rate={brand.rate}
                            reason={brand.reason}
                            meta1={brand.meta1}
                            meta2={brand.meta2}
                        />
                    ))}
            </div>
        </section>
    );
}

export default BrandsGrid