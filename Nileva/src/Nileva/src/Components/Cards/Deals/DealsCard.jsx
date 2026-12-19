import React, { useEffect, useState } from "react";
import "./DealsCard.css";
import DealDetailsModal from "./DealDetailsModal";

export default function DealsCard({ deal }) {
  const [openModal, setOpenModal] = useState(false);
  const [liked, setLiked] = useState(false);

  const [minutes, setMinutes] = useState(
    parseInt(deal.endTime.split(":")[0])
  );

  const [seconds, setSeconds] = useState(
    parseInt(deal.endTime.split(":")[1])
  );

  useEffect(() => {
    const timer = setInterval(() => {
      if (minutes === 0 && seconds === 0) {
        clearInterval(timer);
      } else if (seconds === 0) {
        setMinutes((prev) => prev - 1);
        setSeconds(59);
      } else {
        setSeconds((prev) => prev - 1);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [minutes, seconds]);

  return (
    <div className="deal-card">
      {/* Header */}
      <div className="deal-header">
        <div className="hot-deal">{deal.badge}</div>

        <div className="countdown">
          Ends in {minutes}:{seconds.toString().padStart(2, "0")}
        </div>
      </div>

      {/* Product Image */}
      <div className="image-section">
        <img src={deal.image} alt={deal.name} />
      </div>

      {/* Rating */}
      <div className="rating-row">
        <div>
          ⭐ {deal.rating} ({deal.reviews} Reviews)
        </div>

        <button
          className="wishlist"
          onClick={() => setLiked(!liked)}
        >
          {liked ? "❤️ Saved" : "🤍 Save"}
        </button>
      </div>

      {/* Product */}
      <div className="product-info">
        <h3>{deal.name}</h3>
        <p>{deal.description}</p>
      </div>

      {/* Prices */}
      <div className="price-section">
        <span className="current-price">
          KSh {deal.price.toLocaleString()}
        </span>

        <span className="old-price">
          KSh {deal.oldPrice.toLocaleString()}
        </span>
      </div>

      {/* Discount */}
      <div className="discount-row">
        <span className="discount">
          {deal.discount}% OFF
        </span>

        <span className="saving">
          Save KSh {deal.savings.toLocaleString()}
        </span>
      </div>

      {/* Store */}
      <div className="store">
        🏪 {deal.seller}
      </div>

      {/* Benefits */}
      <div className="benefits">
        {deal.freeDelivery && <div>✓ Free Delivery</div>}
        {deal.officialStore && <div>✓ Official Store</div>}
        <div>✓ Return in {deal.returnDays} Days</div>
      </div>

      {/* Progress */}
      <div className="progress">
        <div
          className="progress-fill"
          style={{ width: `${deal.claimed}%` }}
        ></div>
      </div>

      <div className="claimed">
        {deal.claimed}% Claimed
      </div>

      <div className="remaining">
        Remaining: {deal.remaining} Items
      </div>

      {/* Buttons */}
      <div className="buttons">
        <button className="grab">
          Grab Deal
        </button>

        <button
            className="details"
            onClick={() => setOpenModal(true)}
        >
            View Details
        </button>

        <DealDetailsModal
            open={openModal}
            onClose={() => setOpenModal(false)}
            deal={deal}
        />
      </div>
      </div>
  );
}