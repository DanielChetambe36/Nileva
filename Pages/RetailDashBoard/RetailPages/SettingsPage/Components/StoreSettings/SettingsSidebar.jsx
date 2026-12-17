import settingsNavigation from "../../../../../../data/settingsNavigation";

export default function SettingsSidebar({
    activeSection,
    setActiveSection
}) {

    return (
        <div className="w-72 bg-white border-end vh-100">

            <div className="p-4 border-bottom">

                <h5 className="fw-bold">
                    Settings
                </h5>

                <small className="text-muted">
                    Store Administration
                </small>

            </div>

            <div className="list-group list-group-flush">

                {settingsNavigation.map(section => (

                    <button
                        style={{marginBottom:"10px"}}
                        key={section.id}
                        className={`list-group-item list-group-item-action ${
                            activeSection === section.id
                                ? "active"
                                : ""
                        }`}
                        onClick={() => setActiveSection(section.id)}
                    >

                        <div className="fw-semibold">

                            {section.icon} {section.title}

                        </div>

                        <small>

                            {section.description}

                        </small>

                    </button>

                ))}

            </div>

        </div>
    );

}