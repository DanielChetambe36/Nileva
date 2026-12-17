import { useNavigate } from 'react-router-dom';
import ProductCard from "../../Components/Cards/ProductCard.jsx"
function DealsGrid(){
    const navigate = useNavigate();
    const deals=[
        {
            id: 1,
            value: -30,
            delivery: "Same Day",
            image:"https://images.unsplash.com/photo-1542838132-92c53300491e",
            name: "SmartPhone X Pro",
            price1: 490,
            price2: 700,
            stock: 12,
            meta2: "Compare",
            meta3: "AR Preview",
            state: "In Stock"
        },
        {
             id: 2,
            value: -45,
            delivery: "Fast Delivery",
            image:"https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
            name: "Wireless HeadPhones",
            price1: 110,
            price2: 200,
            stock:  7,
            meta2: "Top Rated",
            meta3: "Quick View",
            state: "Limited Stock"
        },
        {
             id: 3,
            value: -20,
            delivery: "",
            image:"https://images.unsplash.com/photo-1542838132-92c53300491e",
            name: "Kitchen Blender",
            price1: 80,
            price2: 100,
            stock:  18,
            meta2: "Bundle Offer",
            meta3: "View Shop",
            state: "In Stock"
        },
        {
             id: 4,
            value: -35,
            delivery: "",
            image:"https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
            name: "Fashion Sneakers",
            price1: 65,
            price2: 100,
            stock:  70,
            meta2: "Trending",
            meta3: "AR TRY-On",
            state: "Almost Sold Out"
        },
        {
             id: 5,
            value: -35,
            delivery: "",
            image:"https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
            name: "Fashion Sneakers",
            price1: 65,
            price2: 100,
            stock:  70,
            meta2: "Trending",
            meta3: "AR TRY-On",
            state: "Almost Sold Out"
        },
        {
             id: 6,
            value: -35,
            delivery: "",
            image:"https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
            name: "Fashion Sneakers",
            price1: 65,
            price2: 100,
            stock:  70,
            meta2: "Trending",
            meta3: "AR TRY-On",
            state: "Almost Sold Out"
        }
    ];

    let hours = 12;
    let minutes = 0;
    let seconds = 0;

    function updateCountdown() {
    if (seconds === 0) {
        if (minutes === 0) {
            if (hours === 0) return;
            hours--;
            minutes = 59;
            seconds = 59;
        } else {
            minutes--;
            seconds = 59;
        }
    } else {
        seconds--;
    }

    document.getElementById("countdown").innerText =
        `${String(hours).padStart(2, '0')}:` +
        `${String(minutes).padStart(2, '0')}:` +
        `${String(seconds).padStart(2, '0')}`;
}

setInterval(updateCountdown, 1000);

    return(
    <section>
        <div className="section-header">
            <h2>Promotion & Deals of the Day</h2>
            <div className="deal-timer">
                Ends In: <span id="countdown">12:00:00</span>
            </div>
            <button className="view-all-deals" onClick={() => navigate("/deals")}>View All Deals</button>
        </div>
        <div className="product-slider">
            {deals.map((deal) => (
                <ProductCard
                    key={deal.id}
                    value={deal.value}
                    delivery={deal.delivery}
                    image={deal.image}
                    name={deal.name}
                    price1={deal.price1}
                    price2={deal.price2}
                    stock={deal.stock}
                    meta2={deal.meta2}
                    meta3={deal.meta3}
                    state={deal.state}
                />
            ))}
        </div>
</section>

    );
}

export default DealsGrid