// src/pages/PatientDetails.jsx
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getPatientById } from "../api/api";

function PatientDetails() {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPatient = async () => {
      try {
        const data = await getPatientById(id);
        setPatient(data);
      } catch (err) {
        console.error("Error fetching patient:", err);
        setError("Patient not found");
      }
    };
    fetchPatient();
  }, [id]);

  if (error) return <p className="text-red-500 p-6">{error}</p>;
  if (!patient) return <p className="p-6">Loading patient details...</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <Link to="/patients" className="text-blue-500 hover:underline mb-4 inline-block">
        ← Back to Patients
      </Link>
      <h1 className="text-2xl font-bold mb-2">{patient.name}</h1>
      <p><strong>Age:</strong> {patient.age}</p>
      <p><strong>Gender:</strong> {patient.gender}</p>
      {patient.notes && <p><strong>Notes:</strong> {patient.notes}</p>}
    </div>
  );
}

export default PatientDetails;
