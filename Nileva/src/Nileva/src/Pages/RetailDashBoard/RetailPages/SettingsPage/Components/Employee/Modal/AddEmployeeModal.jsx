

export default function AddEmployeeModal({
    open,
    onClose
}) {

    if (!open) return null;

    return (

        <div className="modalOverlay">

            <div className="employeeModal">

                <div className="modalHeader">

                    <h2>Add New Employee</h2>

                    <button onClick={onClose}>
                    </button>

                </div>

                <div className="modalBody">

                    <section>

                        <h3>Personal Information</h3>

                        <div className="grid2">

                            <input placeholder="First Name"/>

                            <input placeholder="Last Name"/>

                            <input placeholder="Email Address"/>

                            <input placeholder="Phone Number"/>

                            <input placeholder="National ID"/>

                            <input placeholder="Profile Photo URL"/>

                        </div>

                    </section>

                    <section>

                        <h3>Employment Details</h3>

                        <div className="grid2">

                            <input placeholder="Employee ID"/>

                            <select>

                                <option>Department</option>

                                <option>Sales</option>

                                <option>Inventory</option>

                                <option>Finance</option>

                            </select>

                            <input placeholder="Job Title"/>

                            <select>

                                <option>Nairobi</option>

                                <option>Kisumu</option>

                                <option>Mombasa</option>

                            </select>

                            <select>

                                <option>Supervisor</option>

                            </select>

                            <select>

                                <option>Employment Type</option>

                                <option>Permanent</option>

                                <option>Contract</option>

                                <option>Intern</option>

                            </select>

                        </div>

                    </section>

                    <section>

                        <h3>Access & Security</h3>

                        <div className="grid2">

                            <input placeholder="Username"/>

                            <input
                                type="password"
                                placeholder="Password"
                            />

                            <input
                                type="password"
                                placeholder="Confirm Password"
                            />

                            <select>

                                <option>Cashier</option>

                                <option>Manager</option>

                                <option>Inventory Officer</option>

                            </select>

                            <select>

                                <option>Active</option>

                                <option>Pending</option>

                                <option>Suspended</option>

                            </select>

                        </div>

                        <div className="checkboxes">

                            <label>

                                <input type="checkbox"/>

                                Send Login Email

                            </label>

                            <label>

                                <input type="checkbox"/>

                                Require Password Change

                            </label>

                            <label>

                                <input type="checkbox"/>

                                Enable Two Factor Authentication

                            </label>

                        </div>

                    </section>

                    <section>

                        <h3>Notes</h3>

                        <textarea
                            rows={5}
                            placeholder="Additional notes..."
                        />

                    </section>

                </div>

                <div className="modalFooter">

                    <button
                        className="cancelBtn"
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                    <button className="saveBtn">
                        Save Employee
                    </button>

                </div>

            </div>

        </div>

    );

}