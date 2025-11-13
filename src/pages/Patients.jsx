// src/pages/Patients.jsx
import React, { useEffect, useState } from "react";
import PatientForm from "../components/PatientForm";
import PatientTable from "../components/PatientTable";
import { useAuth } from "../contexts/AuthContext";
import {
  listenToPatients,
  addPatient as apiAddPatient,
  updatePatient as apiUpdatePatient,
  deletePatient as apiDeletePatient,
} from "../api/api";

function Patients() {
  const { user } = useAuth();
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingPatient, setEditingPatient] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    // subscribe to live updates
    const unsubscribe = listenToPatients((updatedPatients) => {
      console.log("Live update:", updatedPatients);
      setPatients(updatedPatients);
      setLoading(false);
    });

    return () => unsubscribe(); // cleanup on unmount
  }, []);

  const addPatient = async (patient) => {
    try {
      await apiAddPatient(patient);
    } catch (err) {
      console.error("Failed to add patient:", err);
      setError("Failed to add patient.");
    }
  };

  const handleEdit = async (updatedPatient) => {
    try {
      await apiUpdatePatient(updatedPatient.id, updatedPatient);
      setEditingPatient(null);
    } catch (err) {
      console.error("Update failed:", err);
      setError("Failed to update patient.");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this patient?")) return;
    try {
      await apiDeletePatient(id);
    } catch (err) {
      console.error("Delete failed:", err);
      setError("Failed to delete patient.");
    }
  };

  if (loading) return <p className="p-6">Loading patients...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-4">Patients</h1>

      {user.role === "frontdesk" && (
        <div className="mb-6">
          <PatientForm
            onSubmit={editingPatient ? handleEdit : addPatient}
            editingPatient={editingPatient}
            onCancel={() => setEditingPatient(null)}
          />
        </div>
      )}

      <PatientTable
        patients={patients}
        onEdit={setEditingPatient}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default Patients;
