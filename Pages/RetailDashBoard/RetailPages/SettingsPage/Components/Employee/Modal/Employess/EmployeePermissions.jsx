import "./EmployeePermission.css";

const permissions = [
    {
        module: "Inventory",
        view: true,
        add: true,
        edit: true,
        delete: true,
        approve: true,
        export: true,
    },
    {
        module: "Products",
        view: true,
        add: true,
        edit: true,
        delete: true,
        approve: true,
        export: true,
    },
    {
        module: "Orders",
        view: true,
        add: true,
        edit: true,
        delete: false,
        approve: true,
        export: true,
    },
    {
        module: "Customers",
        view: true,
        add: true,
        edit: true,
        delete: false,
        approve: false,
        export: true,
    },
    {
        module: "Reports",
        view: true,
        add: false,
        edit: false,
        delete: false,
        approve: false,
        export: true,
    },
    {
        module: "Finance",
        view: true,
        add: false,
        edit: true,
        delete: false,
        approve: true,
        export: true,
    },
];

const mark = (allowed) =>
    allowed ? (
        <span className="permission yes">✔</span>
    ) : (
        <span className="permission no">✖</span>
    );

export default function EmploymentPermission(){
    return (
        <div className="permission-card">

            <div className="permission-header">
                <h3>Permission Matrix</h3>
                <p>Employee access rights across TradePulse modules.</p>
            </div>

            <table className="permission-table">
                <thead>
                    <tr>
                        <th>Module</th>
                        <th>View</th>
                        <th>Add</th>
                        <th>Edit</th>
                        <th>Delete</th>
                        <th>Approve</th>
                        <th>Export</th>
                    </tr>
                </thead>

                <tbody>
                    {permissions.map((item) => (
                        <tr key={item.module}>
                            <td className="module-name">{item.module}</td>
                            <td>{mark(item.view)}</td>
                            <td>{mark(item.add)}</td>
                            <td>{mark(item.edit)}</td>
                            <td>{mark(item.delete)}</td>
                            <td>{mark(item.approve)}</td>
                            <td>{mark(item.export)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    );
}