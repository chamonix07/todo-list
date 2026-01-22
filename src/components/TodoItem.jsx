export default function TodoItem({ todo, index, toggleComplete, removeTodo }) {
  return (
    <div
      className="border-bottom px-4 py-4"
      style={{
        borderBottomColor: "rgba(207, 215, 231, 0.3)",
        backgroundColor: "transparent",
        transition: "background-color 0.2s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(0, 0, 0, 0.02)")}
      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
    >
      <div className="mb-3">
        <div className="d-flex gap-2 align-items-baseline">
          <span
            style={{
              color: "#4c669a",
              fontSize: "0.875rem",
              fontWeight: "600",
              minWidth: "25px",
            }}
          >
            {index}.
          </span>
          <p
            className="mb-0 fw-500 fs-6"
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
              opacity: todo.completed ? 0.5 : 1,
              color: "#0d121b",
              transition: "all 0.2s",
            }}
          >
            {todo.text}
          </p>
        </div>
      </div>
      <div className="d-flex gap-2">
        <button
          onClick={() => toggleComplete(todo.id)}
          className={`btn btn-sm py-1 px-3 d-flex align-items-center gap-2 fw-semibold ${
            todo.completed
              ? "btn-success text-white"
              : "btn-outline-success"
          }`}
          style={{
            fontSize: "0.75rem",
            borderRadius: "0.375rem",
            transition: "all 0.2s",
          }}
        >
          <span className="material-symbols-outlined" style={{ fontSize: "0.875rem" }}>
            {todo.completed ? "check_circle" : "circle"}
          </span>
          {todo.completed ? "Completed" : "Complete"}
        </button>
        <button
          onClick={() => removeTodo(todo.id)}
          className="btn btn-sm btn-outline-danger py-1 px-3 d-flex align-items-center gap-2 fw-semibold"
          style={{
            fontSize: "0.75rem",
            borderRadius: "0.375rem",
            transition: "all 0.2s",
          }}
        >
          <span className="material-symbols-outlined" style={{ fontSize: "0.875rem" }}>
            delete
          </span>
          Remove
        </button>
      </div>
    </div>
  );
}