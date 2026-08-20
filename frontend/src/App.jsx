import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import "./index.css";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import AIAnalyst from "./pages/AIAnalyst";
import Reports from "./pages/Reports";
import DataSource from "./pages/DataSource";
import Settings from "./pages/Settings";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50">

        <Sidebar />

        <Navbar />

        <main className="ml-64 min-h-screen pt-20">
          <Routes>

            <Route
              path="/"
              element={<Navigate to="/dashboard" replace />}
            />

            <Route
              path="/dashboard"
              element={<Dashboard />}
            />

            <Route
              path="/analytics"
              element={<Analytics />}
            />

            <Route
              path="/ai-analyst"
              element={<AIAnalyst />}
            />

            <Route
              path="/reports"
              element={<Reports />}
            />

            <Route
              path="/data-source"
              element={<DataSource />}
            />

            <Route
              path="/settings"
              element={<Settings />}
            />

          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;