// src/pages/TasksCalendarPage.js
import React, { useState, useEffect } from "react";

export default function TasksCalendarPage() {
  const todayStr = new Date().toDateString();
  const [selectedDate, setSelectedDate] = useState(todayStr);
  const [tasksByDate, setTasksByDate] = useState(() =>
    JSON.parse(localStorage.getItem("tasksByDate") || "{}")
  );
  const [newTask, setNewTask] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [category, setCategory] = useState("General");
  const [suggestion, setSuggestion] = useState("");

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("tasksByDate", JSON.stringify(tasksByDate));
  }, [tasksByDate]);

  // Current tasks
  const tasks = tasksByDate[selectedDate] || [];
  const completedCount = tasks.filter((t) => t.completed).length;
  const progress =
    tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  // Smart task suggestion
  useEffect(() => {
    if (tasks.length === 0) {
      setSuggestion("✨ Add your first task for today!");
    } else if (progress < 50) {
      setSuggestion("⚡ Try completing a high-priority task first!");
    } else if (progress === 100) {
      setSuggestion("🎉 All tasks done for this day! Great work!");
    } else {
      setSuggestion("💪 Keep going, you’re on track!");
    }
  }, [progress, tasks]);

  // Add Task
  function addTask() {
    if (!newTask.trim()) return;
    const task = {
      id: Date.now(),
      text: newTask,
      completed: false,
      priority,
      category,
    };
    const updatedTasks = [...tasks, task];
    setTasksByDate({ ...tasksByDate, [selectedDate]: updatedTasks });
    setNewTask("");
  }

  // Toggle Completion
  function toggleTask(id) {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasksByDate({ ...tasksByDate, [selectedDate]: updatedTasks });

    const completedTask = updatedTasks.find((t) => t.id === id);
    if (completedTask?.completed) {
      localStorage.setItem("tasksCompletedToday", "true");
      let points = parseInt(localStorage.getItem("points") || "0", 10);
      points += 2;
      localStorage.setItem("points", points.toString());
    }
  }

  // Delete Task
  function deleteTask(id) {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasksByDate({ ...tasksByDate, [selectedDate]: updatedTasks });
  }

  // Generate Calendar Grid (Current Month)
  function generateCalendar() {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    let days = [];
    for (let i = 0; i < firstDay; i++) days.push(null);
    for (let d = 1; d <= daysInMonth; d++) days.push(d);

    return days;
  }

  const days = generateCalendar();

  return (
    <div style={{ padding: "20px", maxWidth: "900px", margin: "0 auto" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        Tasks & Calendar
      </h1>

      {/* Calendar */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: "5px",
          marginBottom: "20px",
        }}
      >
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div
            key={d}
            style={{ textAlign: "center", fontWeight: "bold", padding: "5px" }}
          >
            {d}
          </div>
        ))}
        {days.map((d, idx) => {
          if (d === null) return <div key={idx}></div>;
          const dateStr = new Date(
            new Date().getFullYear(),
            new Date().getMonth(),
            d
          ).toDateString();

          const isSelected = dateStr === selectedDate;
          const hasTasks = tasksByDate[dateStr]?.length > 0;

          return (
            <div
              key={d}
              onClick={() => setSelectedDate(dateStr)}
              style={{
                padding: "10px",
                textAlign: "center",
                borderRadius: "8px",
                cursor: "pointer",
                background: isSelected
                  ? "#4f46e5"
                  : hasTasks
                  ? "#e0f2fe"
                  : "#f3f4f6",
                color: isSelected ? "#fff" : "#000",
              }}
            >
              {d}
            </div>
          );
        })}
      </div>

      {/* Selected Date & Tasks */}
      <h2>
        Tasks for {selectedDate} ({progress}% done)
      </h2>

      {/* Add Task */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Enter a task..."
          style={{ flex: 1, padding: "10px" }}
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>General</option>
          <option>Work</option>
          <option>Study</option>
          <option>Health</option>
          <option>Personal</option>
        </select>
        <button className="btn btn-green" onClick={addTask}>
          Add
        </button>
      </div>

      {/* Suggestion */}
      <div
        style={{
          marginBottom: "15px",
          padding: "10px",
          borderRadius: "8px",
          background: "#fef9c3",
          color: "#92400e",
        }}
      >
        💡 {suggestion}
      </div>

      {/* Task List */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((task) => (
          <li
            key={task.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "8px",
              padding: "10px",
              border: "1px solid #ddd",
              borderRadius: "8px",
              background: task.completed ? "#dcfce7" : "#fff",
            }}
          >
            <div>
              <span
                style={{
                  textDecoration: task.completed ? "line-through" : "none",
                  fontWeight: task.priority === "High" ? "bold" : "normal",
                  color:
                    task.priority === "High"
                      ? "red"
                      : task.priority === "Medium"
                      ? "orange"
                      : "green",
                }}
              >
                {task.text}
              </span>{" "}
              <small style={{ marginLeft: "10px", color: "#555" }}>
                [{task.priority} | {task.category}]
              </small>
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              <button
                className="btn btn-indigo"
                onClick={() => toggleTask(task.id)}
              >
                {task.completed ? "Undo" : "Done"}
              </button>
              <button
                className="btn btn-red"
                onClick={() => deleteTask(task.id)}
              >
                ❌
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
