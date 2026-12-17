import React, { useState } from "react";
import "./UserProfileModal.css";
import UserOrders from "./Components/UserOrders";
import UserPayments from "./Components/UserPayments";
import UserLoginHistory from "./Components/UserLoginHistory";
import UserReviews from "./Components/UserReviews";


    const tabs = ["Overview", "Orders", "Payments", "Login History", "Reviews"];

    export default function UserProfileModal({open, onClose, user}) {
            const [activeTab, setActiveTab] = useState("Overview");
                if (!open || !user) return null;
    return (
        <div className="profile-overlay">
            <div className="profile-modal">
                {/* Header */}
                <div className="profile-header">
                    <button className="back-btn" onClick={onClose}>  ← Back </button>
                    <h2>User Profile</h2>
                    <button className="close-btn" onClick={onClose}>  ✕ </button>
                </div>

                {/* Top Section */}
                <div className="profile-top">
                    <div className="left-info">
                        <div className="avatar">
                            {user.name.charAt(0)}
                        </div>

                        <div>
                            <h2>{user.name}</h2>
                            <p>{user.role}</p>
                            <p>{user.address}</p>
                        </div>
                    </div>

                    <div className="right-info">
                        <button> Related Accounts </button>
                        <button className="status-btn"> {user.status} </button>
                    </div>
                </div>

                {/* Tabs */}
                <div className="profile-tabs">
                    {tabs.map(tab => (
                        <button key={tab} className={ activeTab === tab ? "active-tab" : "" }
                            onClick={() => setActiveTab(tab)}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div className="profile-content">
                    {activeTab === "Overview" && (
                        <div>
                            <h3>Basic Information</h3>
                            <table>
                                <tbody>
                                    <tr>
                                        <td>User ID</td>
                                        <td>{user.id}</td>
                                    </tr>
                                    <tr>
                                        <td>Name</td>
                                        <td>{user.name}</td>
                                    </tr>
                                    <tr>
                                        <td>Phone</td>
                                        <td>{user.phone}</td>
                                    </tr>
                                    <tr>
                                        <td>Role</td>
                                        <td>{user.role}</td>
                                    </tr>
                                    <tr>
                                        <td>Status</td>
                                        <td>{user.status}</td>
                                    </tr>
                                    <tr>
                                        <td>Address</td>
                                        <td>{user.address}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    )}

                    {activeTab === "Orders" && (<UserOrders/>)}

                    {activeTab === "Payments" && ( <UserPayments/>)}

                    {activeTab === "Login History" && ( <UserLoginHistory/> )}

                    {activeTab === "Reviews" && ( <UserReviews/>)}
                </div>

                <div>
                    <button>Approve</button>
                    <button>Suspend</button>
                </div>
            </div>
        </div>
    );
}