const tabs = [
    {
        id: "Supermarket",
        label: "Supermarket"
    },
    {
        id: "Wholesale",
        label: "Wholesale"
    },
    {
        id: "Pharmacy",
        label: "Pharmacy"
    },
    {
        id: "Electronics",
        label: "Electronics"
    },
    {
        id: "Fashion",
        label: "Fashion"
    }
];

export default function shopOptions({
    activeTab,
    setActiveTab
}) {
    return (
        <div className="employee-tabs">
            {tabs.map(tab => (
                <select
                    key={tab.id}
                    className={
                        activeTab === tab.id
                            ? "tab active"
                            : "tab"
                    }
                    onClick={() => setActiveTab(tab.id)}
                >
                    <option>{tab.label}</option>
                </select>
            ))}
        </div>
    );
}