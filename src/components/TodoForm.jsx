import { useState } from "react";

function TodoForm({ onSubmit, priorities }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState(priorities.MEDIUM);
  const [dueDate, setDueDate] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!title.trim()) {
      newErrors.title = "El título es requerido";
    }
    if (dueDate && new Date(dueDate) < new Date().setHours(0, 0, 0, 0)) {
      newErrors.dueDate = "La fecha límite no puede ser en el pasado";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({
        title: title.trim(),
        description: description.trim(),
        priority,
        dueDate: dueDate || null,
      });
      setTitle("");
      setDescription("");
      setPriority(priorities.MEDIUM);
      setDueDate("");
      setErrors({});
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="title">Título *</label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={errors.title ? "error" : ""}
          placeholder="Ingresa el título de la tarea"
        />
        {errors.title && <span className="error-message">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="description">Descripción</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Ingresa la descripción de la tarea (opcional)"
          rows="3"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="priority">Prioridad</label>
          <select
            id="priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value={priorities.LOW}>Baja</option>
            <option value={priorities.MEDIUM}>Media</option>
            <option value={priorities.HIGH}>Alta</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="dueDate">Fecha Límite</label>
          <input
            type="date"
            id="dueDate"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className={errors.dueDate ? "error" : ""}
            min={new Date().toISOString().split("T")[0]}
          />
          {errors.dueDate && (
            <span className="error-message">{errors.dueDate}</span>
          )}
        </div>
      </div>

      <button type="submit" className="btn-submit">
        AGREGAR TAREA
      </button>
    </form>
  );
}

export default TodoForm;

