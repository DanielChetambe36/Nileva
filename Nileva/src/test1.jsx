import { BrowserRouter as Router, Routes, Route, BrowserRouter } from "react-router-dom";
import Homepage from "./Pages/Homepage.jsx";
import CategoriesPage from "./Components/CategoriesPage.jsx";
import BrandsPage from "./Components/BrandsPage.jsx";
import NewArrivalsPage from "./Components/NewArrivalsPage.jsx";
import TopRatedPage from "./Components/TopRatedPage.jsx";
import AIShopper from "./Components/AIShopper.jsx";
import ShopLocationPage from "./Components/ShopLocationPage.jsx";
import DealsPage from "./Components/DealsPage.jsx";
import ServicePage from "./Components/ServicePage.jsx";
import HeaderComponent from "./Components/headerComponent.jsx";
import Login from "./Pages/login.jsx"
import HelpPage from "./Pages/HelpPage.jsx"
import MessagePage from "./Pages/MessagePage.jsx"
import Orders from "./Pages/OrdersPage.jsx"
import WishList from "./Pages/WishlistPage.jsx"
import Nav from "./Components/SideNav.jsx";
import CartPage from "./Pages/CartPage.jsx";
import Checkout from "./Pages/Checkout.jsx";
import ShopPage from "./Pages/ShopPage.jsx"
import ListPage from "./Pages/ListPage.jsx";
import ProductCatalog from "./Components/ProductCatalog.jsx";
import "./App.css"
function App() {
  return (
    <BrowserRouter>
      <HeaderComponent/>
      <main id="main">
        <Routes>
          <Route path="/home" element={<Homepage/>} />
          <Route path="/shop" element={<ShopLocationPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/brands" element={<BrandsPage />} />
          <Route path="/deals" element={<DealsPage />} />
          <Route path="/new" element={<NewArrivalsPage />} />
          <Route path="/top-rated" element={<TopRatedPage />} />
          <Route path="/services" element={<ServicePage />} />
          <Route path="/agent" element={<AIShopper />} />
          <Route path="/login" element={<Login />} />
          <Route path="/help" element={<HelpPage />} />
          <Route path="/messages" element={<MessagePage />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/wishlist" element={<WishList />} />
          <Route path="/navigation" element={<Nav />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/shopPage" element={<ShopPage />} />
          <Route path="/catalog" element={<ProductCatalog />} />
        </Routes>
        </main>
    </BrowserRouter>
  );
}

export default App