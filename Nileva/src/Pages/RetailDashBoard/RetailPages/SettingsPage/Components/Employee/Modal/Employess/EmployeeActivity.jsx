import "./EmployeeActivity.css";

const activitySummary = {
    today: 15,
    week: 87,
    month: 312,
};

const activities = [
    {
        id: 1,
        time: "09:45 AM",
        title: "Logged into TradePulse",
        description: "Successful login from Nairobi Branch",
        type: "login",
    },
    {
        id: 2,
        time: "09:52 AM",
        title: "Approved Purchase Order",
        description: "Purchase Order #PO-1024",
        type: "approve",
    },
    {
        id: 3,
        time: "10:15 AM",
        title: "Updated Inventory",
        description: "Added 50 Coca-Cola 500ml bottles",
        type: "inventory",
    },
    {
        id: 4,
        time: "11:20 AM",
        title: "Added New Customer",
        description: "James Mwangi",
        type: "customer",
    },
    {
        id: 5,
        time: "12:35 PM",
        title: "Generated Sales Report",
        description: "Daily Sales Report",
        type: "report",
    },
    {
        id: 6,
        time: "Yesterday 04:10 PM",
        title: "Processed Refund",
        description: "Order #ORD-43882",
        type: "refund",
    },
    {
        id: 7,
        time: "Yesterday 03:30 PM",
        title: "Updated Loyalty Points",
        description: "Customer Reward Balance",
        type: "customer",
    },
    {
        id: 8,
        time: "Yesterday 02:15 PM",
        title: "Logged Out",
        description: "Session Ended",
        type: "logout",
    },
];

export default function EmployeeActivity() {

    return (

        <div className="activity-page">

            <div className="activity-summary">

                <div className="summary-card">
                    <h4>Today</h4>
                    <h2>{activitySummary.today}</h2>
                    <span>Actions</span>
                </div>

                <div className="summary-card">
                    <h4>This Week</h4>
                    <h2>{activitySummary.week}</h2>
                    <span>Actions</span>
                </div>

                <div className="summary-card">
                    <h4>This Month</h4>
                    <h2>{activitySummary.month}</h2>
                    <span>Actions</span>
                </div>

            </div>

            <div className="timeline-card">

                <h3>Recent Activity</h3>

                <div className="timeline">

                    {activities.map((activity) => (

                        <div
                            key={activity.id}
                            className="timeline-item"
                        >

                            <div className="timeline-dot"></div>

                            <div className="timeline-content">

                                <small>{activity.time}</small>

                                <h4>{activity.title}</h4>

                                <p>{activity.description}</p>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </div>

    );

}