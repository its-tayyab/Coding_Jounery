import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });
  const [showFinished, setShowFinished] = useState(true);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const todoText = todo.trim();

    if (!todoText) {
      return;
    }

    if (editingId) {
      setTodos(
        todos.map((item) =>
          item.id === editingId ? { ...item, todo: todoText } : item,
        ),
      );
      setEditingId(null);
    } else {
      setTodos([
        ...todos,
        { id: Date.now().toString(), todo: todoText, isCompleted: false },
      ]);
    }

    setTodo("");
  };

  const handleEdit = (item) => {
    setTodo(item.todo);
    setEditingId(item.id);
  };

  const handleCancelEdit = () => {
    setTodo("");
    setEditingId(null);
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((item) => item.id !== id));
    if (editingId === id) {
      handleCancelEdit();
    }
  };

  const handleCheckbox = (id) => {
    setTodos(
      todos.map((item) =>
        item.id === id ? { ...item, isCompleted: !item.isCompleted } : item,
      ),
    );
  };

  return (
    <>
      <Navbar />
      <main className="todo-app">
        <h1>iTask - Manage your todos in one place</h1>

        <form className="todo-form" onSubmit={handleSubmit}>
          <label htmlFor="todo-input">
            {editingId ? "Edit a todo" : "Add a todo"}
          </label>
          <div className="form-controls">
            <input
              id="todo-input"
              onChange={(event) => setTodo(event.target.value)}
              placeholder="What do you need to do?"
              type="text"
              value={todo}
            />
            <button disabled={!todo.trim()} type="submit">
              {editingId ? "Update" : "Save"}
            </button>
            {editingId && (
              <button onClick={handleCancelEdit} type="button">
                Cancel
              </button>
            )}
          </div>
        </form>

        <label className="show-finished">
          <input
            checked={showFinished}
            onChange={(event) => setShowFinished(event.target.checked)}
            type="checkbox"
          />
          Show finished
        </label>

        <h2>Your todos</h2>
        {todos.length === 0 ? (
          <p className="empty-message">No todos yet. Add one above!</p>
        ) : (
          <ul className="todo-list">
            {todos.map(
              (item) =>
                (showFinished || !item.isCompleted) && (
                  <li className="todo-item" key={item.id}>
                    <label className="todo-text">
                      <input
                        checked={item.isCompleted}
                        onChange={() => handleCheckbox(item.id)}
                        type="checkbox"
                      />
                      <span className={item.isCompleted ? "completed" : ""}>
                        {item.todo}
                      </span>
                    </label>
                    <div className="todo-actions">
                      <button onClick={() => handleEdit(item)} type="button">
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        type="button"
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                ),
            )}
          </ul>
        )}
      </main>
    </>
  );
}

export default App;
