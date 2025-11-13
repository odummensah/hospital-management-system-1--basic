// src/components/PatientForm.jsx
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

function PatientForm({ onSubmit, editingPatient, onCancel }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      age: "",
      gender: "",
    },
  });

  // ✅ Pre-fill form when editing a patient
  useEffect(() => {
    if (editingPatient) {
      reset({
        name: editingPatient.name,
        age: editingPatient.age,
        gender: editingPatient.gender,
      });
    } else {
      reset({
        name: "",
        age: "",
        gender: "",
      });
    }
  }, [editingPatient, reset]);

  const submitHandler = (data) => {
    // ✅ If editing, include the ID
    if (editingPatient) {
      onSubmit({ ...editingPatient, ...data });
    } else {
      onSubmit(data);
    }
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(submitHandler)}
      className="bg-white p-6 rounded-lg shadow-md max-w-md space-y-4"
    >
      <h2 className="text-lg font-semibold">
        {editingPatient ? "Edit Patient" : "Add New Patient"}
      </h2>

      {/* Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Name</label>
        <input
          {...register("name", { required: "Name is required" })}
          className="w-full p-2 border border-gray-300 rounded-md mt-1"
          placeholder="Enter full name"
        />
        {errors.name && (
          <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
        )}
      </div>

      {/* Age */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Age</label>
        <input
          type="number"
          {...register("age", {
            required: "Age is required",
            min: { value: 0, message: "Age must be positive" },
          })}
          className="w-full p-2 border border-gray-300 rounded-md mt-1"
          placeholder="Enter age"
        />
        {errors.age && (
          <p className="text-red-500 text-sm mt-1">{errors.age.message}</p>
        )}
      </div>

      {/* Gender */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Gender</label>
        <select
          {...register("gender", { required: "Gender is required" })}
          className="w-full p-2 border border-gray-300 rounded-md mt-1"
        >
          <option value="">Select gender</option>
          <option value="female">Female</option>
          <option value="male">Male</option>
          <option value="other">Other</option>
        </select>
        {errors.gender && (
          <p className="text-red-500 text-sm mt-1">{errors.gender.message}</p>
        )}
      </div>

      {/* Buttons */}
      <div className="flex items-center space-x-3">
        <button
          type="submit"
          className={`${
            editingPatient ? "bg-blue-600" : "bg-green-600"
          } text-white px-4 py-2 rounded-md hover:opacity-90`}
        >
          {editingPatient ? "Save Changes" : "Add Patient"}
        </button>

        {editingPatient && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default PatientForm;
