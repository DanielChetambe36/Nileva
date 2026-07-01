import ServiceGridCard from "../../Components/Cards/ServiceGridCard";
function RetailServiceGrid(){
    const services = [
        {
            id: 1,
            icon: "🔍",
            name: "Smart Search",
            description: "Find exactly what you want with AI-powered search & filters",
            meta: "Try Now"
        },
        {
             id: 2,
            icon: "🛒",
            name: "AR Try-On",
            description: "Visualize products in your space or on yourself before buying",
            meta: "Explore AR"
        },
        {
             id: 3,
            icon: "⚖️",
            name: "Compare Products",
            description: "Check features, prices, and reviews side by side",
            meta: "Compare Now"
        },
        {
             id: 4,
            icon: "🚚",
            name: "Delivery Tracking",
            description: "Real-time tracking of your orders from store to doorstep",
            meta: "Track Orders"
        },
        {
             id: 5,
            icon: "📍",
            name: "Shop Locator",
            description: "Find nearby stores and suppliers instantly",
            meta: "Locate Shops"
        },
        {
             id: 6,
            icon: "🏬",
            name: "Retailer Portal",
            description: "Manage inventory, products, and promotions efficiently",
            meta: "Access Portal"
        },
        {
             id: 7,
            icon: "💡",
            name: "AI Recommendations",
            description: "Get personalised product suggestions based on your shopping habits",
            meta: "See Recommendations"
        },
        {
             id: 8,
            icon: "📊",
            name: "Smart Analytics",
            description: "View insights about trends bestsellers and stock demand",
            meta: "Explore Analytics"
        },
        {
             id: 9,
            icon: "🎁",
            name: "Deals & Offers",
            description: "Never miss limited-time deals, discounts, and promo codes",
            meta: "Check Deals"
        }
    ];
    return(
        <section class="services">

            <div class="section-header">
                <h2>Smart Retail Services</h2>
                <p class="subtext">
                    Tools and features to make your shopping smarter, faster, and more interactive
                </p>
            </div>

            <div class="service-grid">
                {services.map((service) => (
                    <ServiceGridCard
                        key={service.id}
                        icon={service.icon}
                        name={service.name}
                        description={service.description}
                        meta={service.meta}
                    />
                ))}
            </div>

</section>
    );
}

export default RetailServiceGrid