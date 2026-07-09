import DealsCard from "../../Components/Cards/Deals/DealsCard";
import deals from "../../data/deals";

const DealsPage = () => {

  return (
    <div className="deals-page">
       <section className="">
                <div className="deals-grid">
                {deals.map((deal) => (
                  <DealsCard key={deal.id} deal={deal} />
                ))}
                </div>
       </section>
    </div>
  );
};

export default DealsPage