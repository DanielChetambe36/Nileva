import { useNavigate } from "react-router-dom";
import ShopCard from "../../Components/Cards/ShopCard.jsx";

function ShopGrid() {
  const navigate = useNavigate();
    const shops = [
  {
    id: 1,
    name: "FreshMart Supermarket",
    location: "Nairobi",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db" ,
    distance: "1.2Km"
  },
  {
    id: 2,
    name: "QuickPick Groceries",
    location: "Mombasa",
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e",
    distance: "800m"
  },
  {
    id: 3,
    name: "TechHub Electronics",
    location: "Kisumu",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
    distance: "2.4Km"
  },
  {
     id: 3,
    name: "Urban Fashion Store",
    location: "Kisumu",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e",
    distance: "1.7Km"
  }
];
  return (
    <section className="nearby-shops">
    <div className="section-header">
            <h2>Shops Near You</h2>
            <button className="view-all-btn" onClick={() => navigate("/shop")}>View All Nearby</button>
    </div>
    <div className="shop-grid">
      {shops.map((shop) => (
        <ShopCard
          key={shop.id}
          name={shop.name}
          location={shop.location}
          rating={shop.rating}
          image={shop.image}
          distance={shop.distance}
        />
      ))}
    </div>
    </section>
  );
}

export default ShopGrid;