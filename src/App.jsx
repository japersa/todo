import "./App.css";
import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoFilter from "./components/TodoFilter";
import TodoSearch from "./components/TodoSearch";
import { useLocalStorage } from "./hooks/useLocalStorage";

const FILTERS = {
  ALL: "all",
  ACTIVE: "active",
  COMPLETED: "completed",
};

const PRIORITIES = {
  LOW: "low",
  MEDIUM: "medium",
  HIGH: "high",
};

function App() {
  const [todos, setTodos] = useLocalStorage("todos", []);
  const [filter, setFilter] = useState(FILTERS.ALL);
  const [searchQuery, setSearchQuery] = useState("");

  const addTodo = (todoData) => {
    const newTodo = {
      id: Date.now().toString(),
      title: todoData.title,
      description: todoData.description,
      priority: todoData.priority || PRIORITIES.MEDIUM,
      dueDate: todoData.dueDate || null,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const updateTodo = (id, updatedData) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, ...updatedData } : todo
      )
    );
  };

  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  const getFilteredTodos = () => {
    let filtered = todos;

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (todo) =>
          todo.title.toLowerCase().includes(query) ||
          todo.description.toLowerCase().includes(query)
      );
    }

    // Apply status filter
    switch (filter) {
      case FILTERS.ACTIVE:
        return filtered.filter((todo) => !todo.completed);
      case FILTERS.COMPLETED:
        return filtered.filter((todo) => todo.completed);
      default:
        return filtered;
    }
  };

  const filteredTodos = getFilteredTodos();
  const activeTodosCount = todos.filter((todo) => !todo.completed).length;
  const completedTodosCount = todos.filter((todo) => todo.completed).length;

  return (
    <div className="app">
      <div className="container">
        <header className="app-header">
          <h1>Aplicación de Tareas</h1>
          <p className="subtitle">Gestiona tus tareas de manera eficiente</p>
        </header>

        <div className="todo-stats">
          <div className="stat-card">
            <span className="stat-number">{todos.length}</span>
            <span className="stat-label">Total Tareas</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{activeTodosCount}</span>
            <span className="stat-label">Activas</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{completedTodosCount}</span>
            <span className="stat-label">Completadas</span>
          </div>
        </div>

        <TodoForm onSubmit={addTodo} priorities={PRIORITIES} />

        <div className="todo-controls">
          <TodoSearch searchQuery={searchQuery} onSearchChange={setSearchQuery} />
          <TodoFilter
            filter={filter}
            onFilterChange={setFilter}
            filters={FILTERS}
            activeCount={activeTodosCount}
            completedCount={completedTodosCount}
          />
        </div>

        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onUpdate={updateTodo}
          priorities={PRIORITIES}
        />

        {completedTodosCount > 0 && (
          <button className="btn-clear-completed" onClick={clearCompleted}>
            LIMPIAR COMPLETADAS
          </button>
        )}
      </div>
    </div>
  );
}

export default App;
