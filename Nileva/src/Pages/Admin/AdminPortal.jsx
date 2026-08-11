import React from "react";
import "./AdminPortal.css";
import UserProfileModal from "./Modal/UserProfileModal";
import { useState } from "react";
import users from "../../data/users";

function AdminPortal() {
  const [selectedUser, setSelectedUser] = useState(null);
  const [showProfile, setShowProfile] = useState(false);
  const [selectRole, setSelectedRole] = useState("--Select Role--");
  const [status, setStatus] = useState("--Select Status--");
  const [search, setSearch] = useState("");

  const statuses = ["--Select Status--", ...new Set(users.map(u => u.status))];
  const roles = ["--Select Role--", ...new Set(users.map(u => u.role))];

  const openProfile = (user) => {
    setSelectedUser(user);
    setShowProfile(true);
};

const filterUsers = users.filter(user => {
  return(
    (selectRole === "--Select Role--" || user.role === selectRole) &&
    (status === "--Select Status--" || user.status === status) &&
    user.id.toLowerCase().includes(search.toLowerCase())
  );
});
  return (
    <div className="user-page">

      {/* Top Navigation */}

      <div className="top-nav">
        <button className="active">Home</button>
        <button>User Management</button>
        <button>Role Management</button>
        <button>Shops Management</button>
        <button>Product Management</button>
         <button>System Settings</button>
      </div>
    <section className="userSection">
      {/* Summary Cards */}
      <div className="summary">
        <div className="card">
          <h2>Retailers</h2>
          <div style={{display: "flex", flexDirection:"column"}}>
            <span>Pending:320</span>
          </div>
        </div>
        <div className="card">
          <h2>Couriers</h2>
          <div style={{display: "flex", flexDirection:"column"}}>
            <span>Pending:120</span>
          </div>
        </div>
        <div className="card">
          <h2>Suppliers</h2>
          <div style={{display: "flex", flexDirection:"column"}}>
            <span>Pending:200</span>
          </div>
        </div>
        <div className="card">
          <h2>Producers</h2>
          <div style={{display: "flex", flexDirection:"column"}}>
            <span>Pending:20</span>
          </div>
        </div>
      </div>
      <div className="userPerformance">
        <div style={{marginLeft:"-20px", marginBottom:"-20px"}}><h3>Top Performing Customers</h3></div>
        <div>
          <table>
            <thead>
              <tr>
                <th>User Name</th>
                <th>Orders</th>
                <th>Products Revied</th>
                <th>Products Rated</th>
                <th> Retailers Rated</th>
                <th>Couriers Rated</th>
              </tr>
            </thead>
          </table>
        </div>
       
      </div>
      </section>

      {/* Search */}

      <div className="search-section">
        <input
          type="text"
          placeholder="Search User by ID..."
          value = {search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select 
          value={selectRole}
          onChange = {(e) => setSelectedRole(e.target.value)}
        >
         {
          roles.map((role, index) => (
            <option key={index}>{role}</option>
          ))
         }
        </select>

        <select
          value= {status}
          onChange={(e) => setStatus(e.target.value)}
        >
         {statuses.map((s, index) => (
            <option key = {index}>{s}</option>
         ))}
        </select>
      </div>

      {/* Table */}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>User ID</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Role</th>
              <th>Status</th>
              <th>Address</th>
              <th>Profile</th>
            </tr>
          </thead>
          <tbody>
            {filterUsers.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.phone}</td>
                <td>{user.role}</td>
                <td>
                  <span
                    className={
                      user.status === "Active"
                        ? "status active"
                        : "status inactive"
                    }
                  >
                    {user.status}
                  </span>
                </td>
                <td>{user.address}</td>
                <td>

                  <button
                    className="profile-btn"
                    onClick={() => openProfile(user)}
                >
                    View Profile
                </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <UserProfileModal
          open={showProfile}
          user={selectedUser}
          onClose={() => setShowProfile(false)}
      />

    </div>

  );
}

export default AdminPortal;