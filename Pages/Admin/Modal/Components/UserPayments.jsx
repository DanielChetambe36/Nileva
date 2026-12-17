import React, { useMemo, useState } from "react";
import "./UserPayments.css";
import payments from "../../../../data/payments";

export default function UserPayments(){

const [search,setSearch]=useState("");

const filtered=useMemo(()=>{

return payments.filter(payment=>
Object.values(payment)
.join(" ")
.toLowerCase()
.includes(search.toLowerCase())
);

},[search]);

return(

<div className="user-payments">

<div className="payments-toolbar">

<h2>User Payments</h2>

<input
type="text"
placeholder="Search Payment ID, Transaction ID, Order ID, Shop..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
/>

</div>

<div className="payments-table">

<table>

<thead>

<tr>

<th>Payment ID</th>
<th>Transaction ID</th>
<th>Order ID</th>
<th>User ID</th>
<th>Retailer ID</th>
<th>Shop</th>
<th>Amount</th>
<th>Currency</th>
<th>Method</th>
<th>Type</th>
<th>Status</th>
<th>Gateway</th>
<th>Date</th>
<th>Time</th>
<th>Invoice</th>
<th>Action</th>

</tr>

</thead>

<tbody>

{filtered.map(payment=>(

<tr key={payment.paymentId}>

<td>{payment.paymentId}</td>
<td>{payment.transactionId}</td>
<td>{payment.orderId}</td>
<td>{payment.userId}</td>
<td>{payment.retailerId}</td>
<td>{payment.shopName}</td>
<td>{payment.amount.toLocaleString()}</td>
<td>{payment.currency}</td>
<td>{payment.paymentMethod}</td>
<td>{payment.paymentType}</td>

<td>

<span className={`status ${payment.paymentStatus.toLowerCase()}`}>

{payment.paymentStatus}

</span>

</td>

<td>{payment.gateway}</td>
<td>{payment.date}</td>
<td>{payment.time}</td>
<td>{payment.invoice}</td>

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

);

}