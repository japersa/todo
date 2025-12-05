function TodoSearch({ searchQuery, onSearchChange }) {
  return (
    <div className="todo-search">
      <input
        type="text"
        placeholder="Buscar tareas..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        className="search-input"
      />
      {searchQuery && (
        <button
          className="search-clear"
          onClick={() => onSearchChange("")}
          title="Limpiar búsqueda"
        >
          ×
        </button>
      )}
    </div>
  );
}

export default TodoSearch;

