import { useState } from "react";

import employees from "../../../../../../data/employees";
import "./RoleManagement.css";
import AddEmployeeModal from "./Modal/AddEmployeeModal";
import EmployeeViewModal from "./Modal/EmployeeViewModal";

export default function RoleManagement() {

    const [search, setSearch] = useState("");
    const [openModal, setOpenModal] = useState(false);

    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);

    const handleViewProfile = (employee) => {
    setSelectedEmployee(employee);
    setIsViewModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsViewModalOpen(false);
        setSelectedEmployee(null);
    };
    return (
        <div className="rolePage">
            <section className="pageHeader">
                <h1>Employee Management</h1>
                <p> Manage employee accounts, permissions and security</p>
            </section>
            <section className="statsGrid">
                <div className="statCard">
                    <h3>145</h3>
                    <span>Employees</span>
                </div>
                <div className="statCard">
                    <h3>12</h3>
                    <span>Managers</span>
                </div>
                <div className="statCard">
                    <h3>8</h3>
                    <span>Pending</span>
                </div>
                <div className="statCard">
                    <h3>2</h3>
                    <span>Suspended</span>
                </div>
            </section>
            <section className="toolbar">
                <div className="searchBox">
                    <input placeholder="Search employee..." value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <select>
                    <option>All Roles</option>
                    <option>Manager</option>
                    <option>Cashier</option>
                    <option>Inventory Officer</option>
                    <option>Sales</option>
                </select>
                <select>
                    <option>Status</option>
                    <option>Active</option>
                    <option>Offline</option>
                    <option>Pending</option>
                    <option>Suspended</option>
                </select>
                <select>
                    <option>All Branches</option>
                    <option>Nairobi</option>
                    <option>Kisumu</option>
                    <option>Eldoret</option>
                </select>
                <button className="addBtn"
                    onClick={() => setOpenModal(true)}
                >
                    Add Employee
                </button>
                <AddEmployeeModal open={openModal}
                    onClose={() => setOpenModal(false)} />
            </section>
            <section className="tableCard">
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Phone</th>
                            <th>Department</th>
                            <th>Branch</th>
                            <th>Status</th>
                            <th>Last Login</th>
                            <th>Role</th>
                            <th>Profile</th>
                        </tr>
                    </thead>
                    <tbody>
                        {employees
                            .filter(emp =>
                                emp.name.toLowerCase().includes(search.toLowerCase())).map(emp => (
                                <tr key={emp.id}>
                                    <td>
                                        <div className="employee">
                                            <div className="avatar">
                                                {emp.image ? (
                                                <img
                                                    src={emp.image}
                                                    alt={emp.name.charAt(0)}
                                                    className="employee-avatar"
                                                />
                                            ) : (
                                                <div className="employee-avatar-placeholder">
                                                    {emp.name.charAt(0)}
                                                </div>
                                            )}
                                            </div>
                                            <div>
                                                <strong>{emp.name}</strong>
                                                <small>{emp.email}</small>
                                            </div>
                                        </div>
                                    </td>
                                    <td>{emp.phone}</td>
                                    <td>{emp.department}</td>
                                    <td>{emp.branch}</td>
                                    <td>
                                         <span
                                            className={`status ${emp.status.toLowerCase()}`}
                                        >
                                            {emp.status}
                                        </span>
                                    </td>
                                    <td>{emp.lastLogin}</td>
                                    <td>{emp.role}</td>
                                    <td>
                                        <button
                                            onClick={() => handleViewProfile(emp)} >
                                            View Profile
                                        </button>
                                    </td>
                                </tr>
                            ))}
                    </tbody>
                </table>
                <EmployeeViewModal
                    open={isViewModalOpen}
                    onClose={handleCloseModal} 
                    employee={selectedEmployee}
                    />
            </section>
        </div>
    );
}