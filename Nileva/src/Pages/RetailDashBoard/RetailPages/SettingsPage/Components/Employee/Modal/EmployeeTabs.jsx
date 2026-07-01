const tabs = [
    {
        id: "overview",
        label: "Overview"
    },
    {
        id: "permissions",
        label: "Permissions"
    },
    {
        id: "activity",
        label: "Activity"
    },
    {
        id: "security",
        label: "Security"
    },
    {
        id: "employment",
        label: "Employment"
    }
];

export default function EmployeeTabs({
    activeTab,
    setActiveTab
}) {
    return (
        <div className="employee-tabs">
            {tabs.map(tab => (
                <button
                    key={tab.id}
                    className={
                        activeTab === tab.id
                            ? "tab active"
                            : "tab"
                    }
                    onClick={() => setActiveTab(tab.id)}
                >
                    {tab.label}
                </button>
            ))}
        </div>
    );
}