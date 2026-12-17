function PromotionToolbar({
  search,
  setSearch,
  onCreate
}) {

  return (
    <div className="toolbar">

      <input
        type="text"
        placeholder="Search promotion..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <button
        className="create-btn"
        onClick={onCreate}
      >
        + New Promotion
      </button>

    </div>
  );
}

export default PromotionToolbar;