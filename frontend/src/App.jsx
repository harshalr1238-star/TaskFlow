import React, { useEffect, useMemo, useState } from "react";
import {
  Check,
  Circle,
  ListTodo,
  Plus,
  Search,
  Trash2,
  Pencil,
  X,
} from "lucide-react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function api(path = "", options = {}) {
    const response = await fetch(`${API}/tasks${path}`, {
      ...options,
      headers: { "Content-Type": "application/json", ...options.headers },
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Request failed");
    return data;
  }

  async function loadTasks() {
    try {
      setError("");
      setTasks(await api());
    } catch (e) {
      setError(`${e.message} Check backend and MongoDB connection.`);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    loadTasks();
  }, []);

  async function submit(e) {
    e.preventDefault();
    if (!title.trim()) return setError("Please enter a task title.");
    try {
      setError("");
      if (editing) {
        const updated = await api(`/${editing._id}`, {
          method: "PUT",
          body: JSON.stringify({ title: title.trim(), description }),
        });
        setTasks((old) =>
          old.map((t) => (t._id === updated._id ? updated : t)),
        );
      } else {
        const created = await api("", {
          method: "POST",
          body: JSON.stringify({ title: title.trim(), description }),
        });
        setTasks((old) => [created, ...old]);
      }
      setTitle("");
      setDescription("");
      setEditing(null);
    } catch (e) {
      setError(e.message);
    }
  }

  async function toggle(task) {
    try {
      const updated = await api(`/${task._id}`, {
        method: "PUT",
        body: JSON.stringify({ completed: !task.completed }),
      });
      setTasks((old) => old.map((t) => (t._id === updated._id ? updated : t)));
    } catch (e) {
      setError(e.message);
    }
  }

  async function remove(id) {
    if (!window.confirm("Delete this task?")) return;
    try {
      await api(`/${id}`, { method: "DELETE" });
      setTasks((old) => old.filter((t) => t._id !== id));
    } catch (e) {
      setError(e.message);
    }
  }

  function edit(task) {
    setEditing(task);
    setTitle(task.title);
    setDescription(task.description || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const done = tasks.filter((t) => t.completed).length;
  const shown = useMemo(
    () =>
      tasks.filter((t) => {
        const matches =
          filter === "all" ||
          (filter === "active" && !t.completed) ||
          (filter === "completed" && t.completed);
        return (
          matches &&
          `${t.title} ${t.description}`
            .toLowerCase()
            .includes(search.toLowerCase())
        );
      }),
    [tasks, filter, search],
  );

  return (
    <main className="wrap">
      <header>
        <a className="brand" href="#">
          <span>
            <ListTodo size={21} />
          </span>{" "}
          taskflow
        </a>
        <small>Make progress, one task at a time.</small>
      </header>
      <section className="hero">
        <div className="eyebrow">YOUR PERSONAL WORKSPACE</div>
        <h1>
          Make room for
          <br />
          <em>what matters.</em>
        </h1>
        <p>
          Plan your day, keep your focus, and turn small steps into big wins.
        </p>
      </section>
      <section className="stats">
        <div>
          <small>TOTAL TASKS</small>
          <b>{tasks.length}</b>
        </div>
        <div>
          <small>COMPLETED</small>
          <b>{done}</b>
        </div>
        <div>
          <small>IN PROGRESS</small>
          <b>{tasks.length - done}</b>
        </div>
        <div className="progressbox">
          <small>
            DAILY PROGRESS{" "}
            <strong>
              {tasks.length ? Math.round((done / tasks.length) * 100) : 0}%
            </strong>
          </small>
          <div className="bar">
            <i
              style={{
                width: `${tasks.length ? (done / tasks.length) * 100 : 0}%`,
              }}
            />
          </div>
        </div>
      </section>
      <section className="layout">
        <div className="panel">
          <div className="panelhead">
            <div>
              <small>GET STARTED</small>
              <h2>{editing ? "Edit task" : "Add a task"}</h2>
            </div>
            <Plus />
          </div>
          <form onSubmit={submit}>
            <label htmlFor="title">Task name</label>
            <input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Prepare project presentation"
              maxLength="120"
            />
            <label htmlFor="description">
              Description <small>OPTIONAL</small>
            </label>
            <textarea
              id="description"
              rows="4"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add a few details..."
              maxLength="500"
            />
            <div className="actions">
              <button className="primary">
                {editing ? "Save changes" : "Create task"} <Plus size={16} />
              </button>
              {editing && (
                <button
                  type="button"
                  className="secondary"
                  onClick={() => {
                    setEditing(null);
                    setTitle("");
                    setDescription("");
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
        <div className="panel">
          <div className="panelhead">
            <div>
              <small>YOUR LIST</small>
              <h2>
                Tasks <sup>{tasks.length}</sup>
              </h2>
            </div>
          </div>
          <div className="search">
            <Search size={17} />
            <input
              aria-label="Search tasks"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search your tasks..."
            />
            {search && (
              <button onClick={() => setSearch("")}>
                <X size={15} />
              </button>
            )}
          </div>
          <nav>
            {["all", "active", "completed"].map((f) => (
              <button
                key={f}
                className={filter === f ? "chosen" : ""}
                onClick={() => setFilter(f)}
              >
                {f[0].toUpperCase() + f.slice(1)}
              </button>
            ))}
          </nav>
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          {loading ? (
            <div className="empty">Loading tasks...</div>
          ) : shown.length === 0 ? (
            <div className="empty">
              <ListTodo size={25} />
              <b>{tasks.length ? "No matching tasks" : "Your list is clear"}</b>
              <span>
                {tasks.length
                  ? "Try another filter."
                  : "Add your first task to get started."}
              </span>
            </div>
          ) : (
            <div className="list">
              {shown.map((t) => (
                <article key={t._id} className={t.completed ? "completed" : ""}>
                  <button
                    className="check"
                    aria-label="Toggle completion"
                    onClick={() => toggle(t)}
                  >
                    {t.completed ? <Check size={15} /> : <Circle size={19} />}
                  </button>
                  <div className="taskbody">
                    <b>{t.title}</b>
                    {t.description && <p>{t.description}</p>}
                    <small>{new Date(t.createdAt).toLocaleDateString()}</small>
                  </div>
                  <div className="taskbuttons">
                    <button aria-label="Edit task" onClick={() => edit(t)}>
                      <Pencil size={16} />
                    </button>
                    <button
                      aria-label="Delete task"
                      onClick={() => remove(t._id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
      <footer>
        Built with focus. Powered by small steps. <span>TaskFlow © 2026</span>
      </footer>
    </main>
  );
}
