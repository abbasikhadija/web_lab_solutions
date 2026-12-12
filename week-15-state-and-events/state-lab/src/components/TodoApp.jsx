// Homework Task 1 — To-do in React: add, toggle, delete, filter, remaining count.
// All updates are IMMUTABLE: we always make a new array, never push/splice.
import { useState } from "react";

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all"); // all | active | done

  function handleAdd(e) {
    e.preventDefault();
    if (!text.trim()) return;
    const newTodo = { id: Date.now(), text: text.trim(), done: false };
    setTodos([...todos, newTodo]); // add = spread old + new
    setText("");
  }

  function toggleTodo(id) {
    // update one = map, and replace only the matching item
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function deleteTodo(id) {
    // remove = filter out the matching id
    setTodos(todos.filter((t) => t.id !== id));
  }

  // Derived data: calculated during render, NOT stored in state
  const visible = todos.filter((t) => {
    if (filter === "active") return !t.done;
    if (filter === "done") return t.done;
    return true;
  });
  const remaining = todos.filter((t) => !t.done).length;

  return (
    <div>
      <h2>To-do</h2>
      <form onSubmit={handleAdd}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="New task" />
        <button type="submit">Add</button>
      </form>

      <div>
        {["all", "active", "done"].map((f) => (
          <button key={f} type="button" className={filter === f ? "active" : ""} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>

      {visible.length === 0 && <p>Nothing to show.</p>}
      <ul>
        {visible.map((t) => (
          <li key={t.id} className={t.done ? "done" : ""}>
            <input type="checkbox" checked={t.done} onChange={() => toggleTodo(t.id)} />
            <span>{t.text}</span>
            <button type="button" onClick={() => deleteTodo(t.id)}>×</button>
          </li>
        ))}
      </ul>
      <p>{remaining} {remaining === 1 ? "item" : "items"} left</p>
    </div>
  );
}

export default TodoApp;
