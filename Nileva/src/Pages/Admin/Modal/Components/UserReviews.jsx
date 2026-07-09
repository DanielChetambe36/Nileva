import React, { useMemo, useState } from "react";
import "./UserReviews.css";
import reviews1 from "../../../../data/reviews1";

export default function UserReviews(){

const [search,setSearch]=useState("");
const filteredReviews=useMemo(()=>{
     return reviews1.filter(review=>
        Object.values(review).join(" ").toLowerCase().includes(search.toLowerCase()));
},[search]);

const stars=(rating)=>{ return "★".repeat(rating)+"☆".repeat(5-rating);};

return(

<div className="user-reviews">
    <div className="reviews-toolbar">
        <h2>User Reviews</h2>
        <input
        type="text"
        placeholder="Search Review ID, Product, Shop, Review Type..."
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
        />
    </div>

    <div className="reviews-table">
        <table>
        <thead>
            <tr>
                <th>Review ID</th>
                <th>Order ID</th>
                <th>Product</th>
                <th>Review Type</th>
                <th>Target</th>
                <th>Rating</th>
                <th>Title</th>
                <th>Review</th>
                <th>Verified</th>
                <th>Likes</th>
                <th>Dislikes</th>
                <th>Status</th>
                <th>Date</th>
                <th>Action</th>
            </tr>
        </thead>
        <tbody>
        {filteredReviews.map(review=>(
        <tr key={review.reviewId}>
            <td>{review.reviewId}</td>
            <td>{review.orderId}</td>
            <td>{review.productName}</td>
            <td>{review.reviewType}</td>
            <td>{review.targetName}</td>
        <td className="stars">
            {stars(review.rating)}
        </td>
        <td>{review.title}</td>
        <td className="review-text">
          {review.review}
        </td>
        <td>
            <span className={review.verifiedPurchase==="Yes" ? "verified": "not-verified"}>
            {review.verifiedPurchase}
            </span>
        </td>
        <td>{review.likes}</td>
        <td>{review.dislikes}</td>
        <td>
            <span className={`status ${review.status.toLowerCase()}`}>
               {review.status}
            </span>
        </td>
        <td>{review.reviewDate}</td>
        <td>
            <button className="view-btn">
               View
            </button>
        </td>
        </tr>
        ))}
        </tbody>
        </table>
        </div>
    </div>
);}