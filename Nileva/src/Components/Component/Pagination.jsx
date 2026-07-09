import { useState } from "react";
export default function Pagination({products, productPerpage}){
     const [currentPage, setCurrentPage] = useState(1);
     const productsPerPage = productPerpage;

     const lastIndex = currentPage * productsPerPage;
     const firstIndex = lastIndex - productsPerPage;
        
     const currentProducts = products.slice(
              firstIndex,
              lastIndex
            );
        
    const totalPages = Math.ceil(
              products.length / productsPerPage
            );
    return(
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
    );
}