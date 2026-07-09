import ProductCard from "./ProductCard";
import { useState } from "react";
import products from "../../../../../data/products";
import deals from "../../../../../data/deals";
import DealsCard from "../../../../../Components/Cards/Deals/DealsCard";


function ProductGrid() {
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6;
  const dealPerPage = 5;
      
  const lastIndex = currentPage * productsPerPage;
  const lastDealIndex = currentPage * dealPerPage
  const firstIndex = lastIndex - productsPerPage;
  const firstDealIndex = lastDealIndex - dealPerPage
  const currentProducts = products.slice(firstIndex,lastIndex);
  const currentDeal = deals.slice(firstDealIndex, lastDealIndex)
  const totalPages = Math.ceil(products.length / productsPerPage);
  const totalDealPages = Math.ceil(deals.length/dealPerPage)
  return (
    <>
    <section className="section personal">
      <div className="list">
        <div className="section-head">
          <h3>Recommended for you</h3>
          <a href="#">See all</a>
        </div>

        <div className="grid">
          {currentProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </div>

      <aside className="sidebar-card">
        <div className="form card">
          <h4>Recently viewed</h4>
          <div></div>
        </div>

        <div className="form card" style={{marginTop:"12px"}}>
          <h4>Retailer Tools</h4>
          <button className="btn">Retailer Sign-up</button>
          <button className="btn">Supplier Order Form</button>
        </div>
      </aside>
    </section>
    <div className="pagination">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                Previous
              </button>

              <span>
                Page {currentPage} of {totalPages}
              </span>

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                Next
              </button>
        </div>
        <section className="recently">
          <div className="similarHeader">
              <h3>Featured & New Arrival</h3>
          </div>
          <div className="contents">
              {currentProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))};
          </div>
        </section>  
        <section className="">
          <div className="deals-grid">
            <div className="similarHeader">
              <h3>Deals & Coupons</h3>
          </div>
          {currentDeal.map((deal) => (
            <DealsCard key={deal.id} deal={deal} />
          ))}
          </div>
          </section>
          <div className="pagination">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                Previous
              </button>

              <span>
                Page {currentPage} of {totalDealPages}
              </span>

              <button
                disabled={currentPage === totalDealPages}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                Next
              </button>
        </div>
        </>
  );
}

export default ProductGrid;