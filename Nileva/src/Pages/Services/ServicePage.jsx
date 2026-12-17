import React, { useState } from "react";
import "./ServicePage.css";
import services from "../../data/services";

const ServicePage = () => {

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  // 🔍 Search logic
  const handleSearch = () => {
    const filtered = services.filter(s =>
      s.service.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered);
  };

  return (
    <div className="service-page">

      {/* HEADER */}
      <div className="header">
        <h1>🔧 Find Services Near You</h1>
        <p>Search for services and connect instantly with providers</p>
      </div>

      {/* SEARCH BAR */}
      <div className="search-box">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. phone repair, printing, delivery"
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {/* RESULTS */}
      <div className="service-grid">

        {(results.length > 0 ? results : services).map(service => (
          <div key={service.id} className="service-card">

            {/* HEADER */}
            <h2>{service.service}</h2>
            <h4>{service.shopName}</h4>

            {/* METADATA */}
            <div className="meta">
              <span>⭐ {service.rating}</span>
              <span>📍 {service.distance}</span>
              <span>💰 From KES {service.priceFrom}</span>
              <span className={service.available ? "open" : "closed"}>
                {service.available ? "Available" : "Busy"}
              </span>
            </div>

            <p className="desc">{service.description}</p>

            {/* CTA BUTTONS */}
            <div className="cta">
              <button>📞 Call</button>
              <button>💬 Chat</button>
              <button>📍 Directions</button>
              <button className="book">🛒 Book Service</button>
            </div>

          </div>
        ))}

      </div>

    </div>
  );
};

export default ServicePage