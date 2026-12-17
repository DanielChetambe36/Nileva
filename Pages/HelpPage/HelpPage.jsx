import { useState } from "react";
import "./HelpPage.css";
import faqData from "../../data/faqData";

export default function HelpPage() {
  const [openId, setOpenId] = useState(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const toggleFAQ = (id) => {
    setOpenId(openId === id ? null : id);
  };

  const filterData = faqData.filter((item) => {
    const matchesCategory =
      category === "all" || item.category === category;

    const matchesSearch =
      item.question.toLowerCase().includes(search.toLowerCase()) ||
      item.answer.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const contactSupport = () => {
    alert("Redirecting to TradePulse Support...");
  };

  return (
    <div className="help-container">
      <h1>TradePulse Help Center</h1>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search for help..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* CATEGORIES */}
      <div className="categories">
        <button onClick={() => setCategory("all")}>All</button>
        <button onClick={() => setCategory("orders")}>Orders</button>
        <button onClick={() => setCategory("payments")}>Payments</button>
        <button onClick={() => setCategory("delivery")}>Delivery</button>
        <button onClick={() => setCategory("account")}>Account</button>
      </div>

      {/* FAQ LIST */}
      <div className="faq-list">
        {filterData.map((item) => (
          <div key={item.id} className="faq-item">
            <h3 onClick={() => toggleFAQ(item.id)}>
              {item.question}
            </h3>

            {openId === item.id && (
              <p className="answer">{item.answer}</p>
            )}
          </div>
        ))}
      </div>

      {/* SUPPORT SECTION */}
      <div className="support">
        <h2>Still need help?</h2>
        <button onClick={contactSupport}>Contact Support</button>
      </div>
    </div>
  );
}