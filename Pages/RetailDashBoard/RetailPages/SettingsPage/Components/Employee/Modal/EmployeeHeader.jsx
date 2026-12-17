
export default function EmployeeHeader({
    employee,
    onClose,
}) {

    return (
        <>
            <div className="employee-modal-top">
                <button
                    className="back-button"
                    onClick={onClose}
                >
                    ← Employee Profile
                </button>
                <div className="header-actions">
                    <button
                        className="edit-btn"
                    >
                        Edit
                    </button>
                </div>
            </div>
            <div className="employee-summary">
                <img
                    src={employee.image}
                    alt={employee.name}
                    className="employee-avatar"
                />
                <div className="employee-info">
                    <h2>{employee.name}</h2>
                    <p>{employee.role}</p>
                    <span>{employee.branch} Branch</span>
                </div>
                <div className="employee-status">
                    {employee.status}
                </div>
            </div>

        </>
    );

}