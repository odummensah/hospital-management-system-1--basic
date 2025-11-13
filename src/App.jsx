// src/App.jsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import PatientDetails from "./pages/PatientDetails";
import { useAuth } from "./contexts/AuthContext";

function App() {
  const { user } = useAuth(); // current logged-in user

  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      {/* Protected routes */}
      <Route
        path="/dashboard"
        element={user ? <Dashboard /> : <Navigate to="/login" />}
      />
      <Route
        path="/patients"
        element={user ? <Patients /> : <Navigate to="/login" />}
      />
      <Route
        path="/patients/:id"
        element={user ? <PatientDetails /> : <Navigate to="/login" />}
      />

      {/* Default route */}
      <Route path="*" element={<Navigate to={user ? "/dashboard" : "/login"} />} />
    </Routes>
  );
}

export default App;
