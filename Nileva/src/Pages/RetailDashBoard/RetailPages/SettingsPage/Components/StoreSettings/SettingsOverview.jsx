const cards = [

    {
        title: "Store Status",
        value: "Active"
    },

    {
        title: "Verification",
        value: "Verified"
    },

    {
        title: "Profile",
        value: "92%"
    },

    {
        title: "Security",
        value: "Strong"
    },

    {
        title: "Subscription",
        value: "Premium"
    },

    {
        title: "Backup",
        value: "Today"
    }

];

export default function SettingsOverview() {
    return (
        <div className="row g-3 mb-4">
            {cards.map(card => (
                <div className="col-md-4 col-xl-2" key={card.title}>
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <small className="text-muted">
                                {card.title}
                            </small>
                            <h5 className="mt-2">
                                {card.value}
                            </h5>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}