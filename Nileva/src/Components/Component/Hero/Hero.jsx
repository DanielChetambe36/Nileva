import PromotionSlider from "../PromotionSlider/promotionSlider";
function Hero(){
    return(
        <section className="hero">
            <div className="hero-left">
                <h1>Discover Smarter. Shop Faster.</h1>
                <p id="p">
                    AI-powered discovery, real-time smart deals,
                    and personalized recommendations across Kenya.
                </p>

                <div className="hero-buttons">
                    <a href="explore.html" className="primary-btn">Start Exploring</a>
                    <a href="deals.html" className="secondary-btn">View Smart Deals</a>
                </div>

                <div className="hero-badges">
                    <a href="ai-recommendations.html">⚡ AI Recommendations</a>
                    <a href="flash-offers.html">🔥 Flash Offers</a>
                    <a href="local-stores.html">📍 Local Stores</a>
                    <a href="fast-delivery.html">🚚 Fast Delivery</a>
                </div>
            </div>

            <div className="hero-right">
                 <PromotionSlider></PromotionSlider>
            </div>

        </section>
    );
}

export default Hero