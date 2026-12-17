import "./EmployeeEmployment.css";

const employment = {
    employeeId: "EMP-000245",
    employmentType: "Full Time",
    dateJoined: "15 January 2024",
    probationEnd: "15 April 2024",
    contractEnd: "Permanent",
    department: "Operations",
    role: "Store Manager",
    branch: "Nairobi CBD",
    reportsTo: "Jane Wanjiru",
    shift: "Morning Shift",
    workingHours: "08:00 AM - 05:00 PM",
    weeklyOff: "Sunday",
    leaveBalance: 18,
    annualLeave: 30,
    sickLeave: 10,
    performance: "Excellent"
};

export default function EmployeeEmployment() {

    return (

        <div className="employment-page">

            <div className="employment-grid">

                <div className="employment-card">

                    <h3>Employment Details</h3>

                    <div className="employment-item">
                        <label>Employee ID</label>
                        <span>{employment.employeeId}</span>
                    </div>

                    <div className="employment-item">
                        <label>Employment Type</label>
                        <span>{employment.employmentType}</span>
                    </div>

                    <div className="employment-item">
                        <label>Date Joined</label>
                        <span>{employment.dateJoined}</span>
                    </div>

                    <div className="employment-item">
                        <label>Probation End</label>
                        <span>{employment.probationEnd}</span>
                    </div>

                    <div className="employment-item">
                        <label>Contract</label>
                        <span>{employment.contractEnd}</span>
                    </div>

                </div>

                <div className="employment-card">

                    <h3>Organization</h3>

                    <div className="employment-item">
                        <label>Department</label>
                        <span>{employment.department}</span>
                    </div>

                    <div className="employment-item">
                        <label>Role</label>
                        <span>{employment.role}</span>
                    </div>

                    <div className="employment-item">
                        <label>Branch</label>
                        <span>{employment.branch}</span>
                    </div>

                    <div className="employment-item">
                        <label>Reports To</label>
                        <span>{employment.reportsTo}</span>
                    </div>

                </div>

            </div>

            <div className="employment-grid">

                <div className="employment-card">

                    <h3>Work Schedule</h3>

                    <div className="employment-item">
                        <label>Shift</label>
                        <span>{employment.shift}</span>
                    </div>

                    <div className="employment-item">
                        <label>Working Hours</label>
                        <span>{employment.workingHours}</span>
                    </div>

                    <div className="employment-item">
                        <label>Weekly Off</label>
                        <span>{employment.weeklyOff}</span>
                    </div>

                </div>

                <div className="employment-card">

                    <h3>Performance & Leave</h3>

                    <div className="employment-item">
                        <label>Performance Rating</label>
                        <span className="performance excellent">
                            {employment.performance}
                        </span>
                    </div>

                    <div className="employment-item">
                        <label>Leave Balance</label>
                        <span>{employment.leaveBalance} Days</span>
                    </div>

                    <div className="employment-item">
                        <label>Annual Leave</label>
                        <span>{employment.annualLeave} Days</span>
                    </div>

                    <div className="employment-item">
                        <label>Sick Leave</label>
                        <span>{employment.sickLeave} Days</span>
                    </div>

                </div>

            </div>

        </div>

    );

}