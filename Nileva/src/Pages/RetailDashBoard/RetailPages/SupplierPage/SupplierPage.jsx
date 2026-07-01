import SupplierHeader from "./Components/SupplierHeader";
import SupplierStats from "./Components/SupplierStats";
import SupplierFilters from "./Components/SupplierFilters";
import SupplierTable from "./Components/SupplierTable";
import SupplierProducts from "./Components/SupplierProducts";
import PurchaseHistory from "./Components/PurchaseHistory";
import DeliveryAnalytics from "./Components/DeliveryAnalytics";
import PaymentSection from "./Components/PaymentSection";
import CommunicationCenter from "./Components/CommunicationCenter";
import SupplierComparison from "./Components/SupplierComparison";
import AIInsights from "./Components/AIInsights";

import "./SupplierPage.css";

function SupplierPage() {
  return (
    <div className="container">

      <SupplierHeader />

      <SupplierStats />

      <SupplierFilters />

      <SupplierTable />

      <SupplierProducts />

      <PurchaseHistory />

      <DeliveryAnalytics />

      <PaymentSection />

      <CommunicationCenter />

      <SupplierComparison />

      <AIInsights />

    </div>
  );
}

export default SupplierPage;