import React from "react";

function CompletedTasks({ completedTasks, deleteTask }) {
  return (
    <div className="container mx-auto p-6 max-w-md">
      <h2 style={{ marginBottom: "12px" }}>✅ Completed Tasks</h2>
      {completedTasks.length === 0 && <p>No tasks completed yet!</p>}
      <ul>
        {completedTasks.map(task => (
          <li key={task.id} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0" }}>
            <div>
              <span style={{ fontWeight: 500 }}>{task.title}</span>
              <div style={{ fontSize: "12px", color: "#6b7280" }}>
                Completed at: {new Date(task.completedAt).toLocaleString()}
              </div>
            </div>
            <button
              className="delete-btn"
              onClick={() => deleteTask(task.id)}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CompletedTasks;
