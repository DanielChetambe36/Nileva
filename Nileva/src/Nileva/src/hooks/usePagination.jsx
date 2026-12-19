import { useState } from "react";

export default function usePagination(data = [], itemsPerPage = 10) {
  const [currentPage, setCurrentPage] = useState(1);

  const lastIndex = currentPage * itemsPerPage;
  const firstIndex = lastIndex - itemsPerPage;

  const currentItems = data.slice(firstIndex, lastIndex);

  const totalPages = Math.ceil(data.length / itemsPerPage);

  return {
    currentItems,
    currentPage,
    setCurrentPage,
    totalPages,
    firstIndex,
    lastIndex,
  };
}

/**
 * use on any page
 * const {
  currentItems,
  currentPage,
  setCurrentPage,
} = usePagination(products, 10);
 */