import "./InsightsPage.css";

import InsightsHeader from "./Components/InsightsHeader";
import HealthSummary from "./Components/HealthySummary";
import AIInsightsPanel from "./Components/AIInsightsPanel";
import ProductInsights from "./Components/ProductInsights";
import CustomerInsights from "./Components/CustomerInsights";
import InventoryInsights from "./Components/InventoryInsights";
import SupplierInsights from "./Components/SupplierInsights";
import PromotionInsights from "./Components/PromotionInsights";
import BenchmarkInsights from "./Components/BenchmarkInsights";
import PredictiveAnalytics from "./Components/PredictiveAnalytics";

function InsightsPage() {
  return (
    <div className="container">

      <InsightsHeader />

      <HealthSummary />

      <AIInsightsPanel />

      <ProductInsights />

      <CustomerInsights />

      <InventoryInsights />

      <SupplierInsights />

      <PromotionInsights />

      <BenchmarkInsights />

      <PredictiveAnalytics />

    </div>
  );
}

export default InsightsPage;