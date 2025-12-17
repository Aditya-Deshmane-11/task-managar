import React, { useState } from "react";

function TaskInput({ addTask }) {
  const [title, setTitle] = useState("");
  const [dueTime, setDueTime] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask(title, dueTime || null);
    setTitle("");
    setDueTime("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        gap: "8px",
        marginBottom: "18px",
        flexWrap: "wrap",
      }}
    >
      <input
        type="text"
        placeholder="Task name..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ flex: 2, minWidth: "120px" }}
      />
      <input
        type="datetime-local"
        value={dueTime}
        onChange={(e) => setDueTime(e.target.value)}
        style={{ flex: 1, minWidth: "150px" }}
      />
      <button type="submit" style={{ flex: "0 0 auto" }}>
        Add Task
      </button>
    </form>
  );
}

export default TaskInput;
