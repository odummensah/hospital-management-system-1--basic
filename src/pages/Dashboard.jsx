// src/pages/Dashboard.jsx
import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Hospital Management System</h1>
        <div>
          <span className="mr-4">Hello, {user.name} ({user.role})</span>
          <button
            onClick={logout}
            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </header>

      <main>
        <h2 className="text-xl font-semibold mb-4">Dashboard</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Front Desk Menu */}
          {user.role === "frontdesk" && (
            <>
              <Link
                to="/patients"
                className="bg-white p-6 rounded shadow hover:shadow-lg transition text-center"
              >
                <h3 className="font-bold text-lg">Manage Patients</h3>
                <p className="text-gray-600 mt-2">Add and update patient records</p>
              </Link>
            </>
          )}

          {/* Clinician Menu */}
          {user.role === "clinician" && (
            <>
              <Link
                to="/patients"
                className="bg-white p-6 rounded shadow hover:shadow-lg transition text-center"
              >
                <h3 className="font-bold text-lg">View Patients</h3>
                <p className="text-gray-600 mt-2">Access patient details</p>
              </Link>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
