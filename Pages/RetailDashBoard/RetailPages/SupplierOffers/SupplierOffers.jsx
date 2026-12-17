import SupplierHeader from "./Components/SupplierHeader";
import HeroBanner from "./Components/HeroBanner";
import ProductGrid from "./Components/ProductGrid";
import "./SuppliersOffers.css";
import Footer1 from "../../../../Components/Component/Footer/Footer1";

function SupplierOffers() {
  return (
    <div className="supplier-page">
      <SupplierHeader />

      <section className="hero-layout">
        <HeroBanner />
      </section>

      <ProductGrid />
      <Footer1/>
    </div>
  );
}

export default SupplierOffers;