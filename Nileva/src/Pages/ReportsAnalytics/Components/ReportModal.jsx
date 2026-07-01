function ReportModal({
  title,
  children,
  onClose
}) {

  return (
    <div className="modal-overlay">

      <div className="modal-card">

        <div className="modal-header">

          <h3>{title}</h3>

          <button onClick={onClose}>
            Close
          </button>

        </div>

        <div className="modal-body">
          {children}
        </div>

      </div>

    </div>
  );
}

export default ReportModal;