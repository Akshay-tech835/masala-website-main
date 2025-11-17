
import React from "react";
import { useState } from 'react';

const AuthModal = ({ isOpen, onClose, defaultTab = "login" }) => {
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [formData, setFormData] = useState({ email: "", password: "" });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!formData.email || !formData.password) {
      alert("Please fill in all fields");
      return;
    }

    if (activeTab === "signup") {
      // Using a simple state management instead of localStorage
      console.log("Signup successful! Data:", formData);
      alert("Signup successful!");
    } else {
      // Simple login validation
      console.log("Login attempt:", formData);
      alert("Login successful!");
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999] backdrop-blur-sm">
      <div className="bg-white w-96 rounded-2xl shadow-2xl p-6 relative m-4 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl font-bold transition-colors"
          onClick={onClose}
        >
          ✕
        </button>

        {/* Header */}
        <h2 className="text-2xl font-bold text-center text-[#556B2F] mb-6">
          Welcome Back
        </h2>

        {/* Tabs */}
        <div className="flex justify-center border-b mb-6">
          <button
            className={`pb-2 px-6 transition-all ${activeTab === "login"
              ? "border-b-2 border-[#556B2F] font-semibold text-[#556B2F]"
              : "text-gray-500 hover:text-[#556B2F]"
              }`}
            onClick={() => setActiveTab("login")}
          >
            Login
          </button>
          <button
            className={`pb-2 px-6 transition-all ${activeTab === "signup"
              ? "border-b-2 border-[#556B2F] font-semibold text-[#556B2F]"
              : "text-gray-500 hover:text-[#556B2F]"
              }`}
            onClick={() => setActiveTab("signup")}
          >
            Sign Up
          </button>
        </div>

        {/* Form */}
        <div className="space-y-4">
          <div>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#556B2F] focus:border-transparent transition-all"
            />
          </div>

          <div>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#556B2F] focus:border-transparent transition-all"
            />
          </div>

          <button
            onClick={handleSubmit}
            className="w-full bg-[#556B2F] text-white py-3 rounded-lg hover:bg-[#445a26] transition-colors font-medium"
          >
            {activeTab === "login" ? "Login" : "Create Account"}
          </button>
        </div>

        {/* Additional Options */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            {activeTab === "login" ? "Don't have an account? " : "Already have an account? "}
            <button
              type="button"
              onClick={() => setActiveTab(activeTab === "login" ? "signup" : "login")}
              className="text-[#556B2F] hover:text-[#c59b5c] font-medium transition-colors"
            >
              {activeTab === "login" ? "Sign up" : "Login"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};


export default AuthModal;