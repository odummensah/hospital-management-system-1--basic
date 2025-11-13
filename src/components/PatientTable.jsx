// src/components/PatientTable.jsx
import React from "react";
import { Link } from "react-router-dom";

function PatientTable({ patients, onEdit, onDelete }) {
  if (!patients || patients.length === 0)
    return <p className="text-gray-500">No patients found.</p>;

  return (
    <table className="w-full bg-white rounded-lg shadow-md overflow-hidden">
      <thead className="bg-blue-600 text-white">
        <tr>
          <th className="p-3 text-left">Name</th>
          <th className="p-3 text-left">Age</th>
          <th className="p-3 text-left">Gender</th>
          <th className="p-3 text-left">Actions</th>
        </tr>
      </thead>
      <tbody>
        {patients.map((patient) => (
          <tr key={patient.id} className="border-b hover:bg-gray-50">
            <td className="p-3">{patient.name}</td>
            <td className="p-3">{patient.age}</td>
            <td className="p-3">{patient.gender}</td>
            <td className="p-3 flex gap-3">
              <Link
                to={`/patients/${patient.id}`}
                className="text-blue-500 hover:underline"
              >
                View
              </Link>
              {onEdit && (
                <button
                  onClick={() => onEdit(patient)}
                  className="text-green-600 hover:underline"
                >
                  Edit
                </button>
              )}
              {onDelete && (
                <button
                  onClick={() => onDelete(patient.id)}
                  className="text-red-600 hover:underline"
                >
                  Delete
                </button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default PatientTable;
