import React, { useState, useMemo } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import FacultyDashboard from "./pages/FacultyDashboard";
import AdminDashboard from "./pages/AdminDashboard";

function App() {

  /* ===============================
     THEME CONTROL
  =============================== */

  const [mode, setMode] = useState(
    localStorage.getItem("theme") || "light"
  );

  const toggleTheme = () => {
    const newMode = mode === "light" ? "dark" : "light";
    setMode(newMode);
    localStorage.setItem("theme", newMode);
  };

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: mode,
        },
      }),
    [mode]
  );

  /* ===============================
     AUTH & ROLE DETECTION
  =============================== */

  const token = localStorage.getItem("token");
  let role = null;

  if (token) {
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      role = payload.role;
    } catch (err) {
      console.error("Invalid token");
      localStorage.clear();
    }
  }

  /* ===============================
     ROUTING
  =============================== */

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>

        <Routes>

          {/* LOGIN ROUTE */}
          <Route
            path="/"
            element={
              token ? <Navigate to="/dashboard" /> : <Login />
            }
          />

          {/* DASHBOARD ROUTE */}
          <Route
            path="/dashboard"
            element={
              !token ? (
                <Navigate to="/" />
              ) : role === "faculty" ? (
                <FacultyDashboard toggleTheme={toggleTheme} />
              ) : role === "admin" ? (
                <AdminDashboard toggleTheme={toggleTheme} />
              ) : (
                <StudentDashboard toggleTheme={toggleTheme} />
              )
            }
          />

          {/* FALLBACK */}
          <Route path="*" element={<Navigate to="/" />} />

        </Routes>

      </Router>
    </ThemeProvider>
  );
}

export default App;
