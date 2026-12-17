import { useState } from "react";
import "./EmployeeViewmodal.css";
import EmployeeHeader from "./EmployeeHeader";
import EmployeeTabs from "./EmployeeTabs";
import EmploymentPermission from "./Employess/EmployeePermissions";
import EmployeeOverview from "./Employess/EmployeeOverview";
import EmployeeActivity from ".//Employess/EmployeeActivity";
import EmployeeSecurity from "./Employess/EmployeeSecurity";
import EmployeeEmployment from "./Employess/EmployeeEmployment";

export default function EmployeeViewModal({ open, onClose, employee,
}) {
    const [activeTab, setActiveTab] = useState("overview");
    if (!open || !employee) return null;
    return (
        <div className="employee-modal-overlay">
            <div className="employee-modal">
                <EmployeeHeader
                    employee={employee}
                    onClose={onClose}
                />
                <EmployeeTabs
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                />
                <div className="employee-modal-content">
                    {activeTab === "overview" && (
                        <>
                        <h2>Overview Content</h2>
                        <EmployeeOverview  employee={employee}/>
                        </>
                    )}

                    {activeTab === "permissions" && (
                        <>
                        <h2>Permissions Content</h2>
                        <EmploymentPermission/>
                        </>
                    )}

                    {activeTab === "activity" && (
                        <>
                        <h2>Activity Content</h2>
                        <EmployeeActivity employee={employee}/>
                        </>
                    )}

                    {activeTab === "security" && (
                        <>
                        <h2>Security Content</h2>
                        <EmployeeSecurity employee={employee}/>
                        </>
                    )}

                    {activeTab === "employment" && (
                        <>
                        <h2>Employment Content</h2>
                        <EmployeeEmployment employee={employee}/>
                        </>
                    )}

                </div>

            </div>

        </div>
    );

}