import "./DealDetailsModal.css";

export default function DealDetailsModal({
    open,
    onClose,
    deal
}) {

    if (!open) return null;

    return (

        <div className="modal-overlay">

            <div className="deal-modal">

                <button
                    className="close-btn"
                    onClick={onClose}
                >
                    ✕

                </button>

                <div className="modal-top">

                    <img
                        src={deal.image}
                        alt={deal.name}
                    />

                    <div>

                        <h2>{deal.name}</h2>

                        <p>

                            ⭐ {deal.rating}
                            ({deal.reviews} Reviews)

                        </p>

                        <h1>

                            KSh {deal.price.toLocaleString()}

                        </h1>

                        <p className="old-price">

                            KSh {deal.oldPrice.toLocaleString()}

                        </p>

                        <p className="discount">

                            {deal.discount}% OFF

                        </p>

                        <button className="grab">

                            Grab Deal

                        </button>

                    </div>

                </div>

                <section>

                    <h3>Description</h3>

                    <p>

                        {deal.description}

                    </p>

                </section>

                <section>

                    <h3>Specifications</h3>

                    <table>

                        <tbody>

                            <tr>

                                <td>Brand</td>

                                <td>{deal.brand}</td>

                            </tr>

                            <tr>

                                <td>Model</td>

                                <td>{deal.model}</td>

                            </tr>

                            <tr>

                                <td>Colour</td>

                                <td>{deal.color}</td>

                            </tr>

                            <tr>

                                <td>Battery</td>

                                <td>{deal.battery}</td>

                            </tr>

                            <tr>

                                <td>Connectivity</td>

                                <td>{deal.connectivity}</td>

                            </tr>

                        </tbody>

                    </table>

                </section>

                <section>

                    <h3>Seller Information</h3>

                    <p>

                        🏪 {deal.seller}

                    </p>

                    <p>

                        ⭐ {deal.sellerRating}

                    </p>

                    <p>

                        Orders Completed:
                        {deal.orders}

                    </p>

                </section>

                <section>

                    <h3>Delivery</h3>

                    <ul>

                        <li>

                            ✓ Free Delivery

                        </li>

                        <li>

                            ✓ Ships Within 24 Hours

                        </li>

                        <li>

                            ✓ 30 Day Return Policy

                        </li>

                    </ul>

                </section>

                <section>

                    <h3>

                        Stock Status

                    </h3>

                    <div className="progress">

                        <div
                            className="fill"
                            style={{
                                width: `${deal.claimed}%`
                            }}
                        ></div>

                    </div>

                    <p>

                        Remaining

                        {deal.remaining}

                    </p>

                </section>

                <section>

                    <h3>

                        TradePulse Insights

                    </h3>

                    <p>

                        🤖 AI Deal Score:
                        9.6/10

                    </p>

                    <p>

                        🔥 Trending Product

                    </p>

                    <p>

                        📉 Lowest Price in 90 Days

                    </p>

                    <p>

                        👀 156 Retailers Watching

                    </p>

                </section>

            </div>

        </div>

    );

}