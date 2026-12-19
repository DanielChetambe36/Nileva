import "./EmployeeSecurity.css";

const security = {
    accountStatus: "Active",
    passwordChanged: "15 days ago",
    twoFactor: "Enabled",
    accountLocked: "No",
    lastLogin: "Today, 09:45 AM",
    lastIP: "102.45.xxx.xxx",
    device: "Windows 11 • Chrome",
};

const loginHistory = [
    {
        id: 1,
        date: "Today, 09:45 AM",
        location: "Nairobi",
        device: "Windows 11",
        status: "Success",
    },
    {
        id: 2,
        date: "Yesterday, 06:12 PM",
        location: "Kisumu",
        device: "Android",
        status: "Success",
    },
    {
        id: 3,
        date: "3 Days Ago",
        location: "Nairobi",
        device: "Chrome",
        status: "Failed",
    },
];

export default function EmployeeSecurity() {

    return (

        <div className="security-page">

            <div className="security-grid">

                <div className="security-card">

                    <h3>Account Security</h3>

                    <div className="security-item">
                        <label>Account Status</label>
                        <span>{security.accountStatus}</span>
                    </div>

                    <div className="security-item">
                        <label>Password Changed</label>
                        <span>{security.passwordChanged}</span>
                    </div>

                    <div className="security-item">
                        <label>Two-Factor Authentication</label>
                        <span>{security.twoFactor}</span>
                    </div>

                    <div className="security-item">
                        <label>Account Locked</label>
                        <span>{security.accountLocked}</span>
                    </div>

                </div>

                <div className="security-card">

                    <h3>Login Information</h3>

                    <div className="security-item">
                        <label>Last Login</label>
                        <span>{security.lastLogin}</span>
                    </div>

                    <div className="security-item">
                        <label>Last IP Address</label>
                        <span>{security.lastIP}</span>
                    </div>

                    <div className="security-item">
                        <label>Last Device</label>
                        <span>{security.device}</span>
                    </div>

                </div>

            </div>

            <div className="login-history-card">

                <h3>Recent Login History</h3>

                <table className="login-history-table">

                    <thead>

                        <tr>
                            <th>Date</th>
                            <th>Location</th>
                            <th>Device</th>
                            <th>Status</th>
                        </tr>

                    </thead>

                    <tbody>

                        {loginHistory.map(login => (

                            <tr key={login.id}>

                                <td>{login.date}</td>

                                <td>{login.location}</td>

                                <td>{login.device}</td>

                                <td>

                                    <span
                                        className={
                                            login.status === "Success"
                                                ? "login-success"
                                                : "login-failed"
                                        }
                                    >
                                        {login.status}
                                    </span>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>

    );

}