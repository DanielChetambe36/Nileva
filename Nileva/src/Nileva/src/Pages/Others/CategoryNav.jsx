import React from "react";

const CategoryNav= ( ) => {
  return (
     <div className="container" style="max-width:var(--max-width);padding:0 16px;">
      <div className="categories" role="navigation" aria-label="shop categories" id="categories">
        <button className="cat active" data-cat="all">All</button>
        <button className="cat" data-cat="phones">Phones</button>
        <button className="cat" data-cat="audio">Audio</button>
        <button className="cat" data-cat="computing">Computing</button>
        <button className="cat" data-cat="accessories">Accessories</button>
        <button className="cat" data-cat="gaming">Gaming</button>
        <button className="cat" data-cat="offers">Offers</button>
      </div>
    </div>
  );
};

export default CategoryNav