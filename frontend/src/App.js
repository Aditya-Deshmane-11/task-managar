import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import TaskInput from "./TaskInput";
import TaskList from "./TaskList";
import ProgressBar from "./ProgressBar";
import CompletedTasks from "./CompletedTasks";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [completedTasks, setCompletedTasks] = useState([]);
  const [streak, setStreak] = useState(0);
  const [rewards, setRewards] = useState(0);

  // ===== Reward + Streak Logic =====
  const updateRewards = useCallback((completedCount) => {
    setRewards(prev => {
      const newRewards = Math.floor(completedCount / 10);
      if (newRewards > prev) {
        alert(`🎉 You earned a reward! Total rewards: ${newRewards}`);
      }
      return newRewards;
    });
    setStreak(completedCount % 10);
  }, []);

  // ===== Fetch Tasks from Flask =====
  const fetchTasks = useCallback(async () => {
    try {
      const res = await axios.get("/tasks");
      const allTasks = res.data;

      const pending = allTasks.filter(t => !t.completed);
      const completed = allTasks.filter(t => t.completed);

      setTasks(pending);
      setCompletedTasks(completed);
      updateRewards(completed.length);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  }, [updateRewards]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // ===== Add Task =====
  const addTask = async (title, dueTime) => {
    try {
      const res = await axios.post("/tasks", { title, dueTime });
      setTasks(prev => [...prev, res.data]);
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };

  // ===== Toggle Complete =====
  const toggleComplete = async (id, completed) => {
    try {
      const timestamp = new Date().toISOString();
      await axios.put(`/tasks/${id}`, { completed, completedAt: timestamp });

      if (completed) {
        const task = tasks.find(t => t.id === id);
        setTasks(prev => prev.filter(t => t.id !== id));

        const updatedCompleted = [
          ...completedTasks,
          { ...task, completed: true, completedAt: timestamp }
        ];

        setCompletedTasks(updatedCompleted);
        updateRewards(updatedCompleted.length);
      } else {
        const task = completedTasks.find(t => t.id === id);
        setCompletedTasks(prev => prev.filter(t => t.id !== id));
        setTasks(prev => [...prev, { ...task, completed: false }]);
        updateRewards(completedTasks.length - 1);
      }
    } catch (err) {
      console.error("Error updating task:", err);
    }
  };

  // ===== Delete Task =====
  const deleteTask = async (id) => {
    try {
      await axios.delete(`/tasks/${id}`);

      setTasks(prev => prev.filter(t => t.id !== id));
      setCompletedTasks(prev => {
        const updated = prev.filter(t => t.id !== id);
        updateRewards(updated.length);
        return updated;
      });
    } catch (err) {
      console.error("Error deleting task:", err);
    }
  };

  // ===== Progress Calculation =====
  const total = tasks.length + completedTasks.length;
  const progress = total ? (completedTasks.length / total) * 100 : 0;

  return (
    <Router>
      <div className="header">
        <h2>📝 Task Manager</h2>
        <div className="header-links">
          <Link to="/completed">
            <button>Completed Tasks</button>
          </Link>
          <a
            href="https://leetcode.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button>LeetCode</button>
          </a>
        </div>
      </div>

      {/* Rewards */}
      <div style={{ textAlign: "center", margin: "10px 0" }}>
        <div>🏆 Rewards: {rewards}</div>
        <div>🔥 Streak: {streak}/10</div>
      </div>

      <Routes>
        <Route
          path="/"
          element={
            <div className="container">
              <TaskInput addTask={addTask} />
              <ProgressBar progress={progress} />
              <TaskList
                tasks={tasks}
                completedTasks={completedTasks}
                toggleComplete={toggleComplete}
                deleteTask={deleteTask}
              />
            </div>
          }
        />
        <Route
          path="/completed"
          element={
            <CompletedTasks
              completedTasks={completedTasks}
              deleteTask={deleteTask}
            />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
