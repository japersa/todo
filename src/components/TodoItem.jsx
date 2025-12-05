import { useState } from "react";

function TodoItem({ todo, onToggle, onDelete, onUpdate, priorities }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description);
  const [editPriority, setEditPriority] = useState(todo.priority);
  const [editDueDate, setEditDueDate] = useState(todo.dueDate || "");

  const handleSave = () => {
    if (editTitle.trim()) {
      onUpdate(todo.id, {
        title: editTitle.trim(),
        description: editDescription.trim(),
        priority: editPriority,
        dueDate: editDueDate || null,
      });
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setEditDescription(todo.description);
    setEditPriority(todo.priority);
    setEditDueDate(todo.dueDate || "");
    setIsEditing(false);
  };

  const getPriorityClass = (priority) => {
    return `priority-${priority}`;
  };

  const getPriorityLabel = (priority) => {
    const labels = {
      low: "Baja",
      medium: "Media",
      high: "Alta",
    };
    return labels[priority] || priority;
  };

  const isOverdue = () => {
    if (!todo.dueDate || todo.completed) return false;
    return new Date(todo.dueDate) < new Date().setHours(0, 0, 0, 0);
  };

  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString("es-ES", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  if (isEditing) {
    return (
      <div className={`todo-item editing ${getPriorityClass(editPriority)}`}>
        <div className="todo-edit-form">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="edit-input"
            placeholder="Título"
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="edit-textarea"
            placeholder="Descripción"
            rows="2"
          />
          <div className="edit-controls">
            <select
              value={editPriority}
              onChange={(e) => setEditPriority(e.target.value)}
            >
              <option value={priorities.LOW}>Baja</option>
              <option value={priorities.MEDIUM}>Media</option>
              <option value={priorities.HIGH}>Alta</option>
            </select>
            <input
              type="date"
              value={editDueDate}
              onChange={(e) => setEditDueDate(e.target.value)}
              min={new Date().toISOString().split("T")[0]}
            />
          </div>
          <div className="edit-actions">
            <button onClick={handleSave} className="btn-save">
              GUARDAR
            </button>
            <button onClick={handleCancel} className="btn-cancel">
              CANCELAR
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`todo-item ${todo.completed ? "completed" : ""} ${getPriorityClass(
        todo.priority
      )} ${isOverdue() ? "overdue" : ""}`}
    >
      <div className="todo-content">
        <div className="todo-checkbox">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
            id={`todo-${todo.id}`}
          />
          <label htmlFor={`todo-${todo.id}`}></label>
        </div>
        <div className="todo-text">
          <h3 className={todo.completed ? "completed" : ""}>{todo.title}</h3>
          {todo.description && (
            <p className={todo.completed ? "completed" : ""}>
              {todo.description}
            </p>
          )}
          <div className="todo-meta">
            <span className={`priority-badge ${getPriorityClass(todo.priority)}`}>
              {getPriorityLabel(todo.priority)}
            </span>
            {todo.dueDate && (
              <span className={`due-date ${isOverdue() ? "overdue" : ""}`}>
                Vence: {formatDate(todo.dueDate)}
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="todo-actions">
        <button
          onClick={() => setIsEditing(true)}
          className="btn-edit"
          title="Editar tarea"
        >
          EDITAR
        </button>
        <button
          onClick={() => onDelete(todo.id)}
          className="btn-delete"
          title="Eliminar tarea"
        >
          ELIMINAR
        </button>
      </div>
    </div>
  );
}

export default TodoItem;

