function SideNav({
  sections,
  selectedSection,
  setSelectedSection
}) {

  return (
    <aside className="side-nav">

      <h2>Reports & Analytics</h2>

      {
        sections.map(section => (
          <button
            key={section.id}
            className={
              selectedSection === section.id
                ? "nav-btn active"
                : "nav-btn"
            }
            onClick={() =>
              setSelectedSection(section.id)
            }
          >
            {section.label}
          </button>
        ))
      }

    </aside>
  );
}

export default SideNav;