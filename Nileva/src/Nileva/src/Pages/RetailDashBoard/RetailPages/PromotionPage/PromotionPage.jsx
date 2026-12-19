import { useState } from "react";

import promotionsData from "../../../../data/promotions";

import PromotionStats from "./Components/PromotionStats";
import PromotionToolbar from "./Components/PromotionToolbar";
import PromotionTable from "./Components/PromotionTable";
import PromotionInsights from "./Components/PromotionInsights";
import CreatePromotionModal from "./Components/CreatePromotionModal";

import "./PromotionPage.css";

function PromotionPage() {

  const [promotions, setPromotions] = useState(promotionsData);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const filteredPromotions =
    promotions.filter((promo) =>
      promo.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <div className="container">

      <PromotionStats
        promotions={promotions}
      />

      <PromotionToolbar
        search={search}
        setSearch={setSearch}
        onCreate={() => setShowModal(true)}
      />

      <PromotionTable
        promotions={filteredPromotions}
      />

      <PromotionInsights />

      {showModal && (
        <CreatePromotionModal
          setPromotions={setPromotions}
          promotions={promotions}
          closeModal={() =>
            setShowModal(false)
          }
        />
      )}

    </div>
  );
}

export default PromotionPage;