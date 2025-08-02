"use client"
import React, { useState } from 'react';
import { Brain } from 'lucide-react';

const AuthPages = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Patient',
    parentName: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = () => {
    if (isSignUp) {
      console.log('Sign Up:', formData);
      // Handle sign up logic
    } else {
      console.log('Sign In:', { 
        email: formData.email, 
        password: formData.password, 
        role: formData.role,
        parentName: formData.parentName
      });
      // Handle sign in logic
    }
  };

  const toggleAuthMode = () => {
    setIsSignUp(!isSignUp);
    // Reset form when switching modes
    setFormData({
      name: '',
      email: '',
      password: '',
      role: 'Patient',
      parentName: ''
    });
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="bg-gray-700 rounded-lg p-8 w-full max-w-md shadow-2xl">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <Brain className="w-12 h-12 text-blue-400" />
        </div>

        {/* Title */}
        <h1 className="text-white text-2xl font-semibold text-center mb-8">
          {isSignUp ? 'Create Account' : 'Welcome Back'}
        </h1>

        {/* Form */}
        <div className="space-y-4">
          {/* Name field - only for sign up */}
          {isSignUp && (
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                required={isSignUp}
              />
            </div>
          )}

          {/* Email */}
          <div>
            <label className="block text-white text-sm font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-white text-sm font-medium mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              required
            />
          </div>

          {/* Role */}
          <div>
            <label className="block text-white text-sm font-medium mb-2">
              Role
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleInputChange}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            >
              <option value="Patient">Patient</option>
              <option value="Parent">Parent</option>
              <option value="Doctor">Doctor</option>
            </select>
          </div>

          {/* Parent's Name */}
          <div>
            <label className="block text-white text-sm font-medium mb-2">
              Parent's Name
            </label>
            <input
              type="text"
              name="parentName"
              value={formData.parentName}
              onChange={handleInputChange}
              placeholder="Enter parent's name"
              className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 mt-6"
          >
            {isSignUp ? 'Sign Up' : 'Sign In'}
          </button>
        </div>

        {/* Toggle Link */}
        <div className="text-center mt-6">
          <span className="text-gray-400">
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}
          </span>
          <button
            onClick={toggleAuthMode}
            className="text-blue-400 hover:text-blue-300 ml-2 font-medium transition-colors duration-200"
          >
            {isSignUp ? 'Sign In' : 'Sign Up'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthPages;