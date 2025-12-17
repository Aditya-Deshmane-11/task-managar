import React, { useEffect, useState } from "react";

function TaskList({ tasks, toggleComplete, deleteTask }) {
  const [, forceUpdate] = useState(0);

  // Re-render every second
  useEffect(() => {
    const interval = setInterval(() => {
      forceUpdate((n) => n + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const getCountdown = (dueTime) => {
    if (!dueTime) return null;

    const now = new Date();
    const end = new Date(dueTime);
    const diff = end - now;

    if (diff <= 0) return "⏰ Time Over";

    const h = Math.floor(diff / (1000 * 60 * 60));
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    return `⏳ ${h}h ${m}m ${s}s`;
  };

  return (
    <ul>
      {tasks.map((task) => {
        const countdown = getCountdown(task.dueTime);

        return (
          <li key={task.id}>
            <div className="task-left" style={{ alignItems: "center" }}>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={(e) =>
                  toggleComplete(task.id, e.target.checked)
                }
              />

              {/* Inline countdown next to title */}
              <span
                className={`task-title ${
                  task.completed ? "completed" : ""
                }`}
                style={{ marginLeft: "8px" }}
              >
                {task.title}
              </span>

              {countdown && (
                <span
                  className={`countdown ${
                    countdown === "⏰ Time Over" ? "over" : ""
                  }`}
                  style={{ marginLeft: "10px", fontSize: "12px" }}
                >
                  {countdown}
                </span>
              )}
            </div>

            <button
              className="delete-btn"
              onClick={() => deleteTask(task.id)}
            >
              ✕
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export default TaskList;
