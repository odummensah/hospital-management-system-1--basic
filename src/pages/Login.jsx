// src/pages/Login.jsx
import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    login(data.username, data.role);
    navigate("/dashboard");
  };

  return (
    <div
      className="relative flex items-center justify-center min-h-screen"
      style={{
        backgroundImage:
          "url('https://plus.unsplash.com/premium_photo-1682130157004-057c137d96d5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aG9zcGl0YWx8ZW58MHx8MHx8fDA%3D')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/10"></div>

      {/* Login Card */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="relative bg-white/90 p-8 rounded-2xl shadow-2xl w-96 transform transition duration-500 hover:scale-105"
      >
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800 opacity-90">
          Hospital Management System
        </h1>

        {/* Username */}
        <div className="mb-4">
          <label className="block mb-1 font-medium text-gray-700">Username</label>
          <input
            type="text"
            {...register("username", { required: "Username is required" })}
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring focus:border-blue-400 transition"
          />
          {errors.username && (
            <p className="text-red-500 text-sm mt-1">{errors.username.message}</p>
          )}
        </div>

        {/* Role */}
        <div className="mb-4">
          <label className="block mb-1 font-medium text-gray-700">Role</label>
          <select
            {...register("role", { required: "Role is required" })}
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring focus:border-blue-400 transition"
          >
            <option value="">Select Role</option>
            <option value="frontdesk">Front Desk</option>
            <option value="clinician">Clinician</option>
          </select>
          {errors.role && (
            <p className="text-red-500 text-sm mt-1">{errors.role.message}</p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition transform hover:scale-105"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
