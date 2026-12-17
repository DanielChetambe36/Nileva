import "./EmployeeOverview.css";

export default function EmployeeOverview({ employee }) {

    if (!employee) return null;

    return (
        <div className="overview-container">

            <div className="overview-card">

                <h3>Personal Information</h3>

                <div className="overview-grid">

                    <div className="overview-item">
                        <label>Full Name</label>
                        <span>{employee.name}</span>
                    </div>

                    <div className="overview-item">
                        <label>Email Address</label>
                        <span>{employee.email}</span>
                    </div>

                    <div className="overview-item">
                        <label>Phone Number</label>
                        <span>{employee.phone}</span>
                    </div>

                    <div className="overview-item">
                        <label>Department</label>
                        <span>{employee.department}</span>
                    </div>

                    <div className="overview-item">
                        <label>Role</label>
                        <span>{employee.role}</span>
                    </div>

                    <div className="overview-item">
                        <label>Branch</label>
                        <span>{employee.branch}</span>
                    </div>

                    <div className="overview-item">
                        <label>Status</label>

                        <span className={`status-badge ${employee.status.toLowerCase()}`}>
                            {employee.status}
                        </span>

                    </div>

                    <div className="overview-item">
                        <label>Last Login</label>
                        <span>{employee.lastLogin}</span>
                    </div>

                </div>

            </div>

        </div>
    );

}