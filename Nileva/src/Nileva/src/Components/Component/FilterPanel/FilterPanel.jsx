import React from "react";

const FilterPanel = ({ filters, setFilters, applyFilters }) => {
  return (
    <div>
      <input
        type="range"
        min="100"
        max="50000"
        value={filters.price}
        onChange={(e) => {
          const updated = { ...filters, price: e.target.value };
          setFilters(updated);
          applyFilters(updated);
        }}
      />

      <select
        onChange={(e) => {
          const updated = { ...filters, rating: Number(e.target.value) };
          setFilters(updated);
          applyFilters(updated);
        }}
      >
        <option value="0">Any Rating</option>
        <option value="4">4+</option>
        <option value="4.5">4.5+</option>
      </select>
    </div>
  );
};

export default FilterPanel