import { useState } from "react";
import "./StoreBusinessSettings.css";

import SettingsSidebar from "./SettingsSidebar";
import SettingsOverview from "./SettingsOverview";
import GeneralSettings from "./Sections/GeneralSettings";
import FinanceSettings from "./Sections/FinanceSettings";
import SecuritySettings from "./Sections/SecuritySettings";
import SystemSettings from "./Sections/SystemSettings";
import DangerZone from "./Sections/DangerZone";

export default function StoreBusinessSettings() {

    const [activeSection, setActiveSection] = useState("general");

    return (
        <div className="d-flex">
        
            <div className="flex-grow-1 bg-light">
                <div className="container-fluid py-4">
                    <SettingsOverview />
                     <SettingsSidebar
                        activeSection={activeSection}
                        setActiveSection={setActiveSection}
                    />
                    <div className="card">
                        <div className="card-body">
                            <h4 className="fw-bold">
                                {activeSection.toUpperCase()}
                            </h4>
                            <hr />
                             {activeSection=== "general" && (
                               <GeneralSettings/>
                            )}

                             {activeSection === "finance" && (
                                <FinanceSettings/>
                            )}

                             {activeSection === "security" && (
                              <SecuritySettings/>
                            )}

                             {activeSection === "system" && (
                                <SystemSettings/>
                            )}

                             {activeSection === "danger" && (
                               <DangerZone/>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}