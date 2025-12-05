import { useState } from "react";
import TodoItem from "./TodoItem";

function TodoList({ todos, onToggle, onDelete, onUpdate, priorities }) {
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <p>No se encontraron tareas. ¡Agrega una nueva tarea para comenzar!</p>
      </div>
    );
  }

  const sortedTodos = [...todos].sort((a, b) => {
    // Sort by priority first (high > medium > low)
    const priorityOrder = { high: 3, medium: 2, low: 1 };
    if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    }
    // Then by due date (earliest first)
    if (a.dueDate && b.dueDate) {
      return new Date(a.dueDate) - new Date(b.dueDate);
    }
    if (a.dueDate) return -1;
    if (b.dueDate) return 1;
    // Finally by creation date (newest first)
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  return (
    <div className="todo-list">
      {sortedTodos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
          priorities={priorities}
        />
      ))}
    </div>
  );
}

export default TodoList;

