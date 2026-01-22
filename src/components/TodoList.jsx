import React from "react";
import TodoItem from "../components/TodoItem";

export default class TodoList extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      todos: [],
      input: "",
      filter: "all", // all, active, completed
    };
    this.todoId = 0;
  }

  handleInputChange = (e) => {
    this.setState({ input: e.target.value });
  };

  addTodo = (e) => {
    e.preventDefault();
    if (this.state.input.trim() === "") return;

    const newTodo = {
      id: this.todoId++,
      text: this.state.input,
      completed: false,
    };
    this.setState((prevState) => ({
      todos: [...prevState.todos, newTodo],
      input: "",
    }));
  };

  toggleComplete = (id) => {
    this.setState((prevState) => ({
      todos: prevState.todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      ),
    }));
  };

  removeTodo = (id) => {
    this.setState((prevState) => ({
      todos: prevState.todos.filter((todo) => todo.id !== id),
    }));
  };

  setFilter = (filter) => {
    this.setState({ filter });
  };

  clearCompleted = () => {
    this.setState((prevState) => ({
      todos: prevState.todos.filter((todo) => !todo.completed),
    }));
  };

  markAllDone = () => {
    this.setState((prevState) => ({
      todos: prevState.todos.map((todo) => ({ ...todo, completed: true })),
    }));
  };

  getFilteredTodos = () => {
    const { todos, filter } = this.state;
    if (filter === "active") return todos.filter((todo) => !todo.completed);
    if (filter === "completed") return todos.filter((todo) => todo.completed);
    return todos;
  };

  getRemainingCount = () => {
    return this.state.todos.filter((todo) => !todo.completed).length;
  };

  render() {
    const filteredTodos = this.getFilteredTodos();
    const remainingCount = this.getRemainingCount();

    return (
      <div className="min-vh-100 bg-light py-5">
        <div className="container-md">
          {/* Header */}
          <div className="card border-0 shadow-sm mb-5">
            <div className="card-header bg-white border-bottom pb-4 pt-4">
              <div className="d-flex justify-content-between align-items-end gap-3">
                <div>
                  <h1 className="mb-2 fw-bold display-5">My Tasks</h1>
                  <p className="text-muted mb-0">Stay organized and focused on your goals.</p>
                </div>
                <div className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 fs-6">
                  {remainingCount} Tasks Remaining
                </div>
              </div>
            </div>

            {/* Input Section */}
            <div className="card-body border-bottom">
              <form onSubmit={this.addTodo} className="d-flex gap-4">
                <input
                  type="text"
                  value={this.state.input}
                  onChange={this.handleInputChange}
                  placeholder="Add a new task..."
                  className="form-control form-control-md border-0 bg-light"
                />
                <button className="btn btn-primary btn-md px-4" type="submit">
                  Add Task
                </button>
              </form>
            </div>

            {/* Filter Tabs */}
            <div className="card-body bg-white border-bottom py-3">
                <ul className="nav nav-pills" role="tablist">
                <li className="nav-item" role="presentation">
                    <button
                    className={`nav-link ${this.state.filter === "all" ? "active" : ""}`}
                    onClick={() => this.setFilter("all")}
                    aria-current={this.state.filter === "all" ? "page" : undefined}
                    >
                    All Tasks
                    </button>
                </li>
                <li className="nav-item" role="presentation">
                    <button
                    className={`nav-link ${this.state.filter === "active" ? "active" : ""}`}
                    onClick={() => this.setFilter("active")}
                    aria-current={this.state.filter === "active" ? "page" : undefined}
                    >
                    Active
                    </button>
                </li>
                <li className="nav-item" role="presentation">
                    <button
                    className={`nav-link ${this.state.filter === "completed" ? "active" : ""}`}
                    onClick={() => this.setFilter("completed")}
                    aria-current={this.state.filter === "completed" ? "page" : undefined}
                    >
                    Completed
                    </button>
                </li>
                </ul>
            </div>

            {/* Todo Items */}
            <div className="card-body p-0">
              {filteredTodos.length > 0 ? (
                <div>
                  {filteredTodos.map((todo, index) => (
                    <TodoItem
                      key={todo.id}
                      todo={todo}
                      index={index + 1}
                      toggleComplete={this.toggleComplete}
                      removeTodo={this.removeTodo}
                    />
                  ))}
                </div>
              ) : (
                <div className="alert alert-info m-4 text-center">
                  <p className="mb-0 fw-bold">No tasks yet. Add one to get started!</p>
                </div>
              )}
            </div>

            {/* Footer */}
            {this.state.todos.length > 0 && (
              <div className="card-footer bg-light d-flex justify-content-between align-items-center py-3">
                <div className="d-flex gap-2 small">
                  <button
                    onClick={this.clearCompleted}
                    className="btn btn-sm px-3 py-2 text-decoration-none"
                    style={{
                      backgroundColor: "#f8f9fa",
                      color: "#4c669a",
                      border: "1px solid #e0e0e0",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = "#e9ecef";
                      e.currentTarget.style.color = "#135bec";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "#f8f9fa";
                      e.currentTarget.style.color = "#4c669a";
                    }}
                  >
                    Clear Completed
                  </button>
                  <button
                    onClick={this.markAllDone}
                    className="btn btn-sm px-3 py-2 text-decoration-none"
                    style={{
                      backgroundColor: "#f8f9fa",
                      color: "#4c669a",
                      border: "1px solid #e0e0e0",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = "#e9ecef";
                      e.currentTarget.style.color = "#135bec";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "#f8f9fa";
                      e.currentTarget.style.color = "#4c669a";
                    }}
                  >
                    Mark All Done
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
}