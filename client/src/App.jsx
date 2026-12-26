import { useState, useEffect } from 'react';
import './App.css';

const API_URL =
  import.meta.env.VITE_API_URL ||
  'http://localhost:8000/api/tasks';

async function apiRequest(path = '', options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Request failed');
  }

  return data;
}

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Pending');

  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editStatus, setEditStatus] = useState('Pending');

  const [deletingTaskId, setDeletingTaskId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  // Retrieve tasks from MongoDB
  useEffect(() => {
    let active = true;

    apiRequest()
      .then((data) => {
        if (active) setTasks(data);
      })
      .catch((err) => {
        if (active) {
          setError(`Unable to load tasks: ${err.message}`);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  // Create a task
  const addTask = async (e) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Task title is required');
      return;
    }

    setBusy(true);

    try {
      const newTask = await apiRequest('', {
        method: 'POST',
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          status,
        }),
      });

      setTasks((previous) => [newTask, ...previous]);

      setTitle('');
      setDescription('');
      setStatus('Pending');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  // Start editing
  const startEdit = (task) => {
    setError('');
    setDeletingTaskId(null);
    setEditingTaskId(task._id);
    setEditTitle(task.title);
    setEditDescription(task.description);
    setEditStatus(task.status);
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingTaskId(null);
    setEditTitle('');
    setEditDescription('');
    setEditStatus('Pending');
    setError('');
  };

  // Update a task
  const saveEdit = async (e, taskId) => {
    e.preventDefault();
    setError('');

    if (!editTitle.trim()) {
      setError('Task title is required');
      return;
    }

    setBusy(true);

    try {
      const updatedTask = await apiRequest(`/${taskId}`, {
        method: 'PUT',
        body: JSON.stringify({
          title: editTitle.trim(),
          description: editDescription.trim(),
          status: editStatus,
        }),
      });

      setTasks((previous) =>
        previous.map((task) =>
          task._id === taskId ? updatedTask : task
        )
      );

      cancelEdit();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  // Request delete confirmation
  const confirmDelete = (taskId) => {
    cancelEdit();
    setDeletingTaskId(taskId);
  };

  const cancelDelete = () => {
    setDeletingTaskId(null);
    setError('');
  };

  // Delete a task
  const deleteTask = async (taskId) => {
    setError('');
    setBusy(true);

    try {
      await apiRequest(`/${taskId}`, {
        method: 'DELETE',
      });

      setTasks((previous) =>
        previous.filter((task) => task._id !== taskId)
      );

      setDeletingTaskId(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  // Dashboard statistics
  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter(
    (task) => task.status === 'Pending'
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === 'In Progress'
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === 'Completed'
  ).length;

  return (
    <div>
      <header className="header">
        <h1>TaskFlow</h1>
      </header>

      <main className="dashboard">
        <h2>Task Dashboard</h2>
        <p>Manage your tasks and stay productive.</p>

        {error && (
          <p
            role="alert"
            style={{
              color: '#b91c1c',
              backgroundColor: '#fef2f2',
              padding: '12px',
              borderRadius: '8px',
            }}
          >
            {error}
          </p>
        )}

        <div className="stats">
          <div className="stat-card">
            <h3>Total Tasks</h3>
            <h2>{totalTasks}</h2>
          </div>

          <div className="stat-card">
            <h3>Pending</h3>
            <h2>{pendingTasks}</h2>
          </div>

          <div className="stat-card">
            <h3>In Progress</h3>
            <h2>{inProgressTasks}</h2>
          </div>

          <div className="stat-card">
            <h3>Completed</h3>
            <h2>{completedTasks}</h2>
          </div>
        </div>

        <section className="task-form">
          <h2>Add New Task</h2>

          <form onSubmit={addTask}>
            <label htmlFor="title">Task Title</label>

            <input
              id="title"
              type="text"
              placeholder="Enter task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={100}
              required
            />

            <label htmlFor="description">Description</label>

            <textarea
              id="description"
              placeholder="Enter task description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={1000}
            />

            <label htmlFor="status">Status</label>

            <select
              id="status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={busy || loading}
            >
              Add Task
            </button>
          </form>
        </section>

        <section className="task-form">
          <h2>My Tasks</h2>

          {loading ? (
            <p>Loading tasks...</p>
          ) : tasks.length === 0 ? (
            <p>No tasks to display.</p>
          ) : (
            tasks.map((task) => {
              const isEditing = editingTaskId === task._id;
              const isConfirmingDelete =
                deletingTaskId === task._id;

              if (isEditing) {
                return (
                  <div className="task-item" key={task._id}>
                    <form
                      onSubmit={(e) => saveEdit(e, task._id)}
                    >
                      <label htmlFor="edit-title">
                        Task Title
                      </label>

                      <input
                        id="edit-title"
                        type="text"
                        value={editTitle}
                        onChange={(e) =>
                          setEditTitle(e.target.value)
                        }
                        maxLength={100}
                        required
                      />

                      <label htmlFor="edit-description">
                        Description
                      </label>

                      <textarea
                        id="edit-description"
                        value={editDescription}
                        onChange={(e) =>
                          setEditDescription(e.target.value)
                        }
                        maxLength={1000}
                      />

                      <label htmlFor="edit-status">
                        Status
                      </label>

                      <select
                        id="edit-status"
                        value={editStatus}
                        onChange={(e) =>
                          setEditStatus(e.target.value)
                        }
                      >
                        <option>Pending</option>
                        <option>In Progress</option>
                        <option>Completed</option>
                      </select>

                      <div className="task-actions">
                        <button
                          type="submit"
                          className="btn btn-primary"
                          disabled={busy}
                        >
                          Save Changes
                        </button>

                        <button
                          type="button"
                          className="btn btn-cancel"
                          onClick={cancelEdit}
                          disabled={busy}
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                );
              }

              if (isConfirmingDelete) {
                return (
                  <div className="task-item" key={task._id}>
                    <p>Delete &quot;{task.title}&quot;?</p>

                    <div className="task-actions">
                      <button
                        className="btn btn-danger"
                        onClick={() => deleteTask(task._id)}
                        disabled={busy}
                      >
                        Delete
                      </button>

                      <button
                        className="btn btn-cancel"
                        onClick={cancelDelete}
                        disabled={busy}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                );
              }

              return (
                <div className="task-item" key={task._id}>
                  <h3>{task.title}</h3>
                  <p>{task.description}</p>

                  <strong>Status: {task.status}</strong>

                  <div className="task-actions">
                    <button
                      className="btn btn-edit"
                      onClick={() => startEdit(task)}
                      disabled={busy}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger"
                      onClick={() => confirmDelete(task._id)}
                      disabled={busy}
                    >
                      Delete
                    </button>
                  </div>

                  <hr />
                </div>
              );
            })
          )}
        </section>
      </main>
    </div>
  );
}

export default App;