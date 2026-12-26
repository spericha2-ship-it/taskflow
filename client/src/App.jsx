import { useState } from 'react';
import './App.css';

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

  const addTask = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    const newTask = {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      status: status,
    };

    setTasks([...tasks, newTask]);

    setTitle('');
    setDescription('');
    setStatus('Pending');
  };

  const startEdit = (task) => {
    setEditingTaskId(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description);
    setEditStatus(task.status);
  };

  const saveEdit = (e, taskId) => {
    e.preventDefault();

    if (!editTitle.trim()) return;

    setTasks(
      tasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              title: editTitle.trim(),
              description: editDescription.trim(),
              status: editStatus,
            }
          : task
      )
    );

    setEditingTaskId(null);
    setEditTitle('');
    setEditDescription('');
    setEditStatus('Pending');
  };

  const cancelEdit = () => {
    setEditingTaskId(null);
    setEditTitle('');
    setEditDescription('');
    setEditStatus('Pending');
  };

  const confirmDelete = (taskId) => {
    setDeletingTaskId(taskId);
  };

  const cancelDelete = () => {
    setDeletingTaskId(null);
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
    setDeletingTaskId(null);
  };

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
            <label>Task Title</label>
            <input
              type="text"
              placeholder="Enter task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <label>Description</label>
            <textarea
              placeholder="Enter task description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <label>Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

            <button type="submit" className="btn btn-primary">
              Add Task
            </button>
          </form>
        </section>

        <section className="task-form">
          <h2>My Tasks</h2>

          {tasks.length === 0 ? (
            <p>No tasks added yet.</p>
          ) : (
            tasks.map((task) => {
              const isEditing = editingTaskId === task.id;
              const isConfirmingDelete = deletingTaskId === task.id;

              if (isEditing) {
                return (
                  <div className="task-item" key={task.id}>
                    <form onSubmit={(e) => saveEdit(e, task.id)}>
                      <label>Task Title</label>
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        required
                      />

                      <label>Description</label>
                      <textarea
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                      />

                      <label>Status</label>
                      <select
                        value={editStatus}
                        onChange={(e) => setEditStatus(e.target.value)}
                      >
                        <option>Pending</option>
                        <option>In Progress</option>
                        <option>Completed</option>
                      </select>

                      <div className="task-actions">
                        <button type="submit" className="btn btn-primary">
                          Save Changes
                        </button>

                        <button
                          type="button"
                          className="btn btn-cancel"
                          onClick={cancelEdit}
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
                  <div className="task-item" key={task.id}>
                    <p>
                      Delete &quot;{task.title}&quot;?
                    </p>

                    <div className="task-actions">
                      <button
                        className="btn btn-danger"
                        onClick={() => deleteTask(task.id)}
                      >
                        Delete
                      </button>

                      <button
                        type="button"
                        className="btn btn-cancel"
                        onClick={cancelDelete}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                );
              }

              return (
                <div className="task-item" key={task.id}>
                  <h3>{task.title}</h3>
                  <p>{task.description}</p>
                  <strong>Status: {task.status}</strong>

                  <div className="task-actions">
                    <button
                      className="btn btn-edit"
                      onClick={() => startEdit(task)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger"
                      onClick={() => confirmDelete(task.id)}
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