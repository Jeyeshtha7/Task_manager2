
import { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, name: "Complete Assessment", completed: false },
    { id: 2, name: "Write Email", completed: true },
    { id: 3, name: "Solve PYQ", completed: false },
    { id: 4, name: "Review Notes", completed: false }
  ]);

  const [taskName, setTaskName] = useState("");

  // Add a new task
  const addTask = () => {
    if (taskName.trim() === "") {
      alert("Please enter a task");
      return;
    }

    const newTask = {
      id: Date.now(),
      name: taskName,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setTaskName("");
  };

  // Mark task as completed
  const completeTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Delete a task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  return (
    <div className="container">
      <h1>My Task Manager</h1>
      <p>Manage your daily tasks easily.</p>

      <div className="stats">
        <div>
          <h3>Total Tasks</h3>
          <h2>{tasks.length}</h2>
        </div>

        <div>
          <h3>Completed Tasks</h3>
          <h2>{completedCount}</h2>
        </div>
      </div>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter a new task"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
        />

        <button onClick={addTask}>
          Add Task
        </button>
      </div>

      <h2>My Tasks</h2>

      <div className="task-list">
        {tasks.length === 0 ? (
          <p>No tasks available. Add a new task!</p>
        ) : (
          tasks.map((task) => (
            <div className="task" key={task.id}>
              <span
                className={
                  task.completed ? "completed" : ""
                }
              >
                {task.name}
              </span>

              <div>
                <button
                  onClick={() => completeTask(task.id)}
                >
                  {task.completed ? "Undo" : "Complete"}
                </button>

                <button
                  className="delete"
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
