import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";
import Homepage from "./Pages/HomePage/Homepage.jsx";
import CategoriesPage from "./Pages/Categories/CategoriesPage.jsx";
import BrandsPage from "./Pages/BrandsPage/BrandsPage.jsx";
import NewArrivalsPage from "./Pages/NewArrivals/NewArrivalsPage.jsx";
import TopRatedPage from "./Pages/RatingPage/TopRatedPage.jsx";
import AIShopper from "./Pages/AIShopper/AIShopper.jsx";
import ShopLocationPage from "./Pages/ShopLocation/ShopLocationPage.jsx";
import DealsPage from "./Pages/Deals/DealsPage.jsx";
import ServicePage from "./Pages/Services/ServicePage.jsx";
import HeaderComponent from "./Components/Component/Header/HeaderComponent.jsx";
import Login from "./Pages/LoginPage/login.jsx"
import HelpPage from "./Pages/HelpPage/HelpPage.jsx"
import MessagePage from "./Pages/NotificationPage/MessagePage.jsx"
import Orders from "./Pages/OrdersPage/OrdersPage.jsx"
import WishList from "./Pages/WishList/WishlistPage.jsx"
import Nav from "./Components/Component/SideNav/SideNav.jsx";
import CartPage from "./Pages/CartPage/CartPage.jsx";
import Checkout from "./Pages/Checkout/Checkout.jsx";
import ShopPage from "./Pages/ShopPage/ShopPage.jsx"
import ListPage from "./Pages/ListPage/ListPage.jsx";
import TradePulseStore from "./Pages/TradePulseStore/TradePulseStore.jsx";
import ProductDetailPage from "./Pages/ProductDetailPage/ProductDetailPage.jsx";
import OrderTrack from "./Pages/OrderTrack/OrderTrack.jsx";
import TradePulseProfile from "./Pages/TradePulseProfile/TradePulseProfile.jsx";
import EditProfile from "./Pages/EditProfile/EditProflle.jsx";
import RetailerDashboard from "./Pages/RetailDashBoard/RetailerDashboard.jsx";
import ReportsPage from "./Pages/ReportPage/ReportPage.jsx";
import SettingsPage from "./Pages/RetailDashBoard/RetailPages/SettingsPage/SettingsPage.jsx";
import SupplierOffers from "./Pages/RetailDashBoard/RetailPages/SupplierOffers/SupplierOffers.jsx";
import AdminPortal from "./Pages/Admin/AdminPortal.jsx";
import ShopBrowsingPage from "./Pages/ShopBrowsing/ShopBrowsingPage.jsx";
import ForgotPassword from "./Pages/LoginPage/ForgotPassword/ForgotPassword.jsx";
import "./App.css"
function App() {
  return (
    <BrowserRouter>
        <Routes>
          <Route path="/" element={ <TradePulseStore/> } />
          <Route path="/account" element={<TradePulseStore />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/notification" element={ <MessagePage /> } />
          <Route path="/wishlist" element={ <WishList/> } />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/orders" element={ <Orders /> } />
          <Route path="/agent" element={<AIShopper />} />
          <Route path="/services" element={<ServicePage />} />
          <Route path="/deals" element={<DealsPage />} />
          <Route path="/shops" element={<ShopLocationPage />} />
          <Route path="/list" element={<ListPage />} />
          <Route path="/home" element={<SupplierOffers />} />
          <Route path="/orderPage" element={<OrderTrack />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<TradePulseProfile></TradePulseProfile>}></Route>
          <Route path="/editProfile" element={<EditProfile />} />
          <Route path="/help" element={<HelpPage />} />
          <Route path="/analytics" element={<ReportsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/dashBoard" element={<RetailerDashboard />} />
          <Route path="/adminPortal" element={<AdminPortal />} />
        <Route path="/browseShop" element={<ShopBrowsingPage />} />
        <Route path="/forgot-password" element={<ForgotPassword />}
/>
        </Routes>
    </BrowserRouter>
  );
}

export default App