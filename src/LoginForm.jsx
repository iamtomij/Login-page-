import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const LoginForm = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.username.trim() || !formData.password.trim()) {
      toast.error("⚠️ Please fill in both fields!");
      return;
    }
    if (formData.username === "iamtomij" && formData.password === "12345") {
      toast.success("✅ Login successful!");
    } else {
      toast.error("❌ Invalid username or password");
    }

    console.log("Login attempt:", formData);
  };

  return (
    <section className="flex justify-center items-center min-h-screen bg-teal-600">
      <div className="w-full max-w-md px-6 py-10 bg-white rounded-2xl shadow-2xl">
        <form onSubmit={handleSubmit} aria-label="Login Form">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Welcome Back 
            </h1>
            
          </div>

          <div className="mb-6">
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
              className="w-full h-12 px-4 rounded-full border border-gray-300 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          <div className="mb-2 relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full h-12 px-4 pr-12 rounded-full border border-gray-300 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-4 top-3 text-gray-500 hover:text-indigo-600 transition"
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
          </div>
          <a
            href="#"
            className="flex justify-end mb-6 text-indigo-600 text-sm font-medium"
          >
            Forgot Password?
          </a>
          <button
            type="submit"
            className="w-full h-12 text-white text-base font-semibold rounded-full bg-indigo-600 hover:bg-indigo-700 transition-all duration-500 shadow-md"
          >
            Login
          </button>

          <div className="text-center mt-6 text-gray-700">
            Don’t have an account?
            <a href="#" className="text-indigo-600 font-semibold pl-2">
              Sign Up
            </a>
          </div>
        </form>
        <ToastContainer position="top-center" autoClose={2500} />
      </div>
    </section>
  );
};

export default LoginForm;
