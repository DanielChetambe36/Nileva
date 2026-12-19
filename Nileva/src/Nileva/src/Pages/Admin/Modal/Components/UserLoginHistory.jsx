import React, { useMemo, useState } from "react";
import "./UserLoginHistory.css";
import loginHistory from "../../../../data/loginHistory";



export default function UserLoginHistory(){

const [search,setSearch]=useState("");

const filtered=useMemo(()=>{

return loginHistory.filter(login=>

Object.values(login)
.join(" ")
.toLowerCase()
.includes(search.toLowerCase())

);

},[search]);

return(

<div className="user-login-history">

<div className="login-toolbar">

<h2>User Login History</h2>

<input
type="text"
placeholder="Search Login ID, Device, Browser, IP, Country..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
/>

</div>

<div className="login-table">

<table>

<thead>

<tr>

<th>Login ID</th>
<th>Date</th>
<th>Time</th>
<th>Logout</th>
<th>Session</th>
<th>Device</th>
<th>Device Name</th>
<th>OS</th>
<th>Browser</th>
<th>IP Address</th>
<th>Country</th>
<th>City</th>
<th>Method</th>
<th>Status</th>
<th>MFA</th>
<th>Risk</th>
<th>Action</th>

</tr>

</thead>

<tbody>

{filtered.map(login=>(

<tr key={login.loginId}>

<td>{login.loginId}</td>
<td>{login.loginDate}</td>
<td>{login.loginTime}</td>
<td>{login.logoutTime}</td>
<td>{login.sessionDuration}</td>
<td>{login.device}</td>
<td>{login.deviceName}</td>
<td>{login.operatingSystem}</td>
<td>{login.browser}</td>
<td>{login.ipAddress}</td>
<td>{login.country}</td>
<td>{login.city}</td>
<td>{login.loginMethod}</td>

<td>

<span className={`status ${login.loginStatus.toLowerCase()}`}>

{login.loginStatus}

</span>

</td>

<td>{login.mfa}</td>

<td>

<span className={`risk ${login.riskLevel.toLowerCase()}`}>

{login.riskLevel}

</span>

</td>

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