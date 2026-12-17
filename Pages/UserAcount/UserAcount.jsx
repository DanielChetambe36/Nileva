import "./Acount.css"
import { useNavigate } from "react-router-dom";
function UserAccount (){
    const navigate = useNavigate();
    return(
        <>
     <header>
        <div class="logo">
             <div className="logo">
        <button className="hamburger" onClick={navigate("/sidebar")}>
          ☰  
        </button>
        <h3>Nileva</h3>
        </div>
        </div>
         
         <div class="search-section">
            <input type="text" id="search-bar" placeholder="Search products, brands, categories..."/>
            <button onclick="searchProduct()">Search</button>
         </div>
        <div class="header-icons">
            <button id="notif-btn">🔔<span id="notif-count">3</span></button>
            <button id="cart-btn" onClick={() => navigate("/cart")}>🛒<span id="cart-count">2</span></button>
            <div class="profile-dropdown">
                <img src="https://via.placeholder.com/40" alt="Profile" id="profile-pic"/>
                <div class="dropdown-content" id="profile-menu">
                    <a href="#">Profile</a>
                    <a href="#">Settings</a>
                    <a href="#">Logout</a>
                </div>
            </div>
        </div>
    </header>
    </>
    );
}

export default UserAccount