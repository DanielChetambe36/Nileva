
import React, { useEffect, useState, useRef } from "react";
import "./TradePulseProfile.css";

import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import LogoutModal from "../../Components/Modals/LogoutModal/LogoutModal";

import { fetchProfile } from "../../redux/slices/auth/authActions";

import {
    selectUserProfile,
    selectUserFullName,
    selectUserInitials,
    selectProfileLoading,
    selectProfileError
} from "../../redux/slices/auth/authSelectors";

function TradePulseProfile() {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    /* =========================
       REDUX STATE
    ========================= */

    const profile = useSelector(selectUserProfile);
    const fullName = useSelector(selectUserFullName);
    const initials = useSelector(selectUserInitials);

    const loading = useSelector(selectProfileLoading);
    const error = useSelector(selectProfileError);

    /* =========================
       LOCAL UI STATE
    ========================= */

    const [showLogout, setShowLogout] = useState(false);

    const [notifications, setNotifications] = useState({
        promotions: true,
        orders: true,
        delivery: true,
        products: false
    });

    const [addresses] = useState([
        {
            id: 1,
            title: "Home",
            address: "Westlands, Nairobi"
        },
        {
            id: 2,
            title: "Work",
            address: "Upper Hill, Nairobi"
        }
    ]);

    const [wishlist] = useState([
        "Wireless Mouse",
        "Gaming Keyboard",
        "Laptop Stand"
    ]);

    const [orders] = useState([
        {
            id: "TP001",
            product: "Wireless Mouse",
            status: "Delivered"
        },
        {
            id: "TP002",
            product: "Laptop Stand",
            status: "In Transit"
        }
    ]);

    /* =========================
       FETCH PROFILE
    ========================= */

   /* =========================
   FETCH PROFILE & AUTH CHECK
========================= */

useEffect(() => {

    if (!profile) {
        dispatch(fetchProfile())
            .unwrap()
            .catch((error) => {
                console.error("Unable to fetch user profile:", error);
            });
    }

}, [dispatch, profile]);

    /* =========================
       NOTIFICATIONS
    ========================= */

    const toggleNotification = (field) => {
        setNotifications((previous) => ({
            ...previous,
            [field]: !previous[field]
        }));
    };

    /* =========================
       LOADING
    ========================= */

    if (loading && !profile) {
        return (
            <div className="profile-container">
                <div className="profile-main">
                    <p>Loading your profile...</p>
                </div>
            </div>
        );
    }

    /* =========================
       ERROR
    ========================= */

    if (error && !profile) {
        return (
            <div className="profile-container">
                <div className="profile-main">
                    <h2>Unable to load profile</h2>

                    <p>{error}</p>

                    <button
                        onClick={() => dispatch(fetchProfile())}
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    if (!profile) {
            return (
                <div className="profile-container">
                    <div className="profile-main">
                        <h2>Profile unavailable</h2>

                        <p>
                            We couldn't retrieve your profile information.
                            Please try again.
                        </p>

                        <button onClick={() => dispatch(fetchProfile())}>
                            Try Again
                        </button>
                    </div>
                </div>
            );
        }
    

    return (
        <>
            <div className="profile-container">

                {/* SIDEBAR */}

                <div className="profile-sidebar">

                    <div className="profile-avatar">
                        {profile.profilePicture ? (
                            <img
                                src={profile.profilePicture}
                                alt="Profile"
                            />
                        ) : (
                            <span>{initials || "TP"}</span>
                        )}
                    </div>

                    <h2>{fullName || "TradePulse Customer"}</h2>

                    <p>
                        {profile.username || ""}
                    </p>

                    <ul>
                        <li>Dashboard</li>
                        <li>Orders</li>
                        <li>Wishlist</li>
                        <li>Addresses</li>
                        <li>Rewards</li>
                        <li>TradePulse Wallet</li>
                        <li>Security</li>
                        <li>Settings</li>
                    </ul>

                    <button
                        className="logout-btn"
                        onClick={() => setShowLogout(true)}
                    >
                        Logout
                    </button>

                </div>

                {/* MAIN CONTENT */}

                <div className="profile-main">

                    {/* PROFILE HEADER */}

                    <div className="profile-header card">

                        <h1>My Profile</h1>

                        <p>
                            Email: {profile.email || "Not provided"}
                        </p>

                        <p>
                            Phone: {profile.phoneNumber || "Not provided"}
                        </p>

                        <p>
                            Location: {profile.location || "Not provided"}
                        </p>

                        <p>
                            Member Since: {
                                profile.createdAt
                                    ? new Date(profile.createdAt).toLocaleDateString()
                                    : "Not available"
                            }
                        </p>

                        <button
                            onClick={() => navigate("/editProfile")}
                        >
                            Edit Profile
                        </button>

                    </div>

                    {/* SUMMARY */}

                    <div className="summary-grid">

                        <div className="summary-card">
                            <h2>25</h2>
                            <p>Total Orders</p>
                        </div>

                        <div className="summary-card">
                            <h2>{wishlist.length}</h2>
                            <p>Wishlist</p>
                        </div>

                        <div className="summary-card">
                            <h2>8</h2>
                            <p>Reviews</p>
                        </div>

                        <div className="summary-card">
                            <h2>{profile.points || 0}</h2>
                            <p>Reward Points</p>
                        </div>

                    </div>

                    {/* ORDERS */}

                    <div className="card">

                        <h2>Recent Orders</h2>

                        {orders.map((order) => (
                            <div className="item-row" key={order.id}>
                                <span>{order.id}</span>
                                <span>{order.product}</span>
                                <span>{order.status}</span>
                            </div>
                        ))}

                    </div>

                    {/* WISHLIST */}

                    <div className="card">

                        <h2>Wishlist</h2>

                        {wishlist.map((item, index) => (
                            <div className="item-row" key={index}>
                                <span>{item}</span>

                                <button>Add To Cart</button>
                            </div>
                        ))}

                    </div>

                    {/* ADDRESSES */}

                    <div className="card">

                        <h2>Saved Addresses</h2>

                        {addresses.map((address) => (
                            <div className="item-row" key={address.id}>

                                <div>
                                    <strong>{address.title}</strong>
                                    <p>{address.address}</p>
                                </div>

                                <button>Edit</button>

                            </div>
                        ))}

                    </div>

                    {/* REWARDS */}

                    <div className="card">

                        <h2>TradePulse Rewards</h2>

                        <h1>{profile.points || 0} Points</h1>

                        <button>Redeem Rewards</button>

                    </div>

                    {/* NOTIFICATIONS */}

                    <div className="card">

                        <h2>Notification Settings</h2>

                        <label>
                            <input
                                type="checkbox"
                                checked={notifications.promotions}
                                onChange={() => toggleNotification("promotions")}
                            />
                            Promotions
                        </label>

                        <label>
                            <input
                                type="checkbox"
                                checked={notifications.orders}
                                onChange={() => toggleNotification("orders")}
                            />
                            Order Updates
                        </label>

                        <label>
                            <input
                                type="checkbox"
                                checked={notifications.delivery}
                                onChange={() => toggleNotification("delivery")}
                            />
                            Delivery Alerts
                        </label>

                        <label>
                            <input
                                type="checkbox"
                                checked={notifications.products}
                                onChange={() => toggleNotification("products")}
                            />
                            New Products
                        </label>

                    </div>

                </div>

            </div>

            {/* LOGOUT MODAL */}

            {showLogout && (
                <LogoutModal
                    onClose={() => setShowLogout(false)}
                />
            )}

        </>
    );
}

export default TradePulseProfile;
