function TodoFilter({ filter, onFilterChange, filters, activeCount, completedCount }) {
  return (
    <div className="todo-filter">
      <button
        className={`filter-btn ${filter === filters.ALL ? "active" : ""}`}
        onClick={() => onFilterChange(filters.ALL)}
      >
        Todas ({activeCount + completedCount})
      </button>
      <button
        className={`filter-btn ${filter === filters.ACTIVE ? "active" : ""}`}
        onClick={() => onFilterChange(filters.ACTIVE)}
      >
        Activas ({activeCount})
      </button>
      <button
        className={`filter-btn ${filter === filters.COMPLETED ? "active" : ""}`}
        onClick={() => onFilterChange(filters.COMPLETED)}
      >
        Completadas ({completedCount})
      </button>
    </div>
  );
}

export default TodoFilter;

