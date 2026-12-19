import { useNavigate, Link } from "react-router-dom";
import "./Header.css";
import PromotionSlider from "../PromotionSlider/promotionSlider";

function HeaderComponent() {

  const navigate = useNavigate();

    const goToNavigation = () => {
    navigate("/navigation");
  };

  const goToShop = (value) => {
    if (value) {
      navigate(`/shop?type=${value}`);
    }
  };

  return (
    <>
 <header className="header">
      <div className="header-top">

        <div className="logo">
        <button className="hamburger" onClick={goToNavigation}>
          ☰  
        </button>
        <h3>Nileva</h3>
        </div>

        <div className="location">
          <select onChange={(e) => goToShop(e.target.value)}>
            <option value="">--Select Shop Type--</option>
            <option value="local">Local Stores</option>
            <option value="general">General Shop</option>
            <option value="dedicated">Dedicated Shops</option>
            <option value="minimarket">Minimarket</option>
            <option value="supermarket">Supermarket</option>
            <option value="retailers">Retailers</option>
            <option value="wholesalers">Wholesalers</option>
          </select>
        </div>

        <div className="search-bar">
          <input type="text" placeholder="Search..." /> 
        </div>

        <div className="header-links">
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/orders">Orders</Link>
          <Link to="/messages">Notifications</Link>
          <Link to="/help">Help</Link> 
          <Link to="/login">Account</Link> 
        </div>

        <button className="cart-cta" onClick={() => navigate("/cart")}>
          🛒 Cart
        </button>
        </div>
    </header>
    </>
  );
}

export default HeaderComponent