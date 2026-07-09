// src/producer/components/Cards/KPISection.jsx

import React from "react";
import {
    FaBoxes,
    FaTags,
    FaStore,
    FaShoppingCart,
    FaMoneyBillWave,
    FaStar,
    FaEye,
    FaHeart
} from "react-icons/fa";

import KPICard from "./KPICard";

import "./KPISection.css";

const KPISection = () => {

    const kpis = [

        {
            title: "Total Products",
            value: "2,348",
            icon: <FaBoxes />,
            change: "+12%",
            trend: "up",
            subtitle: "Products available in catalog",
            color: "#2563EB"
        },

        {
            title: "Active Brands",
            value: "18",
            icon: <FaTags />,
            change: "+2",
            trend: "up",
            subtitle: "Registered producer brands",
            color: "#7C3AED"
        },

        {
            title: "Retailers Selling",
            value: "5,482",
            icon: <FaStore />,
            change: "+8%",
            trend: "up",
            subtitle: "Retailers using your products",
            color: "#16A34A"
        },

        {
            title: "Orders This Month",
            value: "128,540",
            icon: <FaShoppingCart />,
            change: "+19%",
            trend: "up",
            subtitle: "Orders containing your products",
            color: "#EA580C"
        },

        {
            title: "Revenue Generated",
            value: "KES 28.7M",
            icon: <FaMoneyBillWave />,
            change: "+21%",
            trend: "up",
            subtitle: "Estimated marketplace sales",
            color: "#059669"
        },

        {
            title: "Average Rating",
            value: "4.8 / 5",
            icon: <FaStar />,
            change: "+0.2",
            trend: "up",
            subtitle: "Across all retailers",
            color: "#EAB308"
        },

        {
            title: "Product Views",
            value: "2.4M",
            icon: <FaEye />,
            change: "+31%",
            trend: "up",
            subtitle: "Customer product page visits",
            color: "#0EA5E9"
        },

        {
            title: "Wishlist Adds",
            value: "312K",
            icon: <FaHeart />,
            change: "+14%",
            trend: "up",
            subtitle: "Products saved by shoppers",
            color: "#EC4899"
        }
    ];

    return (
        <section className="kpi-section">
            {
                kpis.map((item, index) => (
                    <KPICard
                        key={index}
                        title={item.title}
                        value={item.value}
                        icon={item.icon}
                        change={item.change}
                        trend={item.trend}
                        subtitle={item.subtitle}
                        color={item.color}
                    />
                ))
            }
        </section>

    );

};

export default KPISection;