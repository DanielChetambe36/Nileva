function ReportSection({
  title,
  children,
  id
}) {

  return (
    <section
      id={id}
      className="report-section"
    >

      <h2>{title}</h2>

      {children}

    </section>
  );
}

export default ReportSection;