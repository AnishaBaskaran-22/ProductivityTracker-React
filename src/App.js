import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import DailyTasksPage from "./pages/DailyTasksPage";
import CalendarPage from "./pages/CalendarPage";
import WeeklyProgressArchive from "./pages/WeeklyProgressArchive";
import NotesPage from "./pages/NotesPage"; // ✅ Import NotesPage

export default function App() {
  return (
    <Router>
      <div style={{ padding: "10px", background: "#f3f4f6" }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tasks" element={<DailyTasksPage />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/weekly-archive" element={<WeeklyProgressArchive />} />
          <Route path="/notes" element={<NotesPage />} /> {/* ✅ New Route */}
        </Routes>
      </div>
    </Router>
  );
}
