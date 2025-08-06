import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import axios from 'axios';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const navigate = useNavigate();

  const validateEmail = (value) => {
    if (!value) return '';
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : 'Invalid email format';
  };
  const validatePassword = (value) => {
    if (!value) return '';
    return value.length >= 8 ? '' : 'Password must be at least 8 characters';
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setEmailError(validateEmail(email));
    setPasswordError(validatePassword(password));
    if (validateEmail(email) || validatePassword(password)) {
      return;
    }
    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        email: email,
        password: password
      });
      if (response.status === 200) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user_id', response.data._id);
        localStorage.setItem('user_name', response.data.name);
        localStorage.setItem('user_email', response.data.email);
        localStorage.setItem('user_phone', response.data.phone);
        localStorage.setItem('user_role', response.data.role);
        if (response.data.role === 'office') {
          navigate('/admin');
        } else if (response.data.role === 'admin') {
          navigate('/admindashboard');
        } else {
          navigate('/');
        }
      }
    } catch (error) {
      alert('Login failed: ' + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div className="min-h-screen bg-[#21170e] text-white font-sans">
      {/* Navbar */}
      <Navbar />
      <div className="max-w-xl mx-auto mt-16 px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-10 mt-6">Welcome to Syria Tours</h2>
        <form className="flex flex-col gap-6 mt-6" onSubmit={handleLogin}>
          <div>
            <input
              type="text"
              placeholder="Username or Email"
              className="w-full bg-[#2d2116] border border-[#5a4630] rounded-lg px-4 py-3 text-white placeholder-[#bfae9c] focus:outline-none focus:border-orange-400"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            {emailError && <div className="text-red-400 text-sm mt-1">{emailError}</div>}
          </div>
          <div>
            <input
              type="password"
              placeholder="Password"
              className="w-full bg-[#2d2116] border border-[#5a4630] rounded-lg px-4 py-3 text-white placeholder-[#bfae9c] focus:outline-none focus:border-orange-400"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
            <div className="text-[#bfae9c] text-xs mt-1">Password must be at least 8 characters</div>
            {passwordError && <div className="text-red-400 text-sm mt-1">{passwordError}</div>}
          </div>
          <div className="flex justify-between items-center text-sm mb-2">
            <a href="#" className="text-[#bfae9c] hover:text-orange-400">Forgot Password?</a>
          </div>
          <button
            type="submit"
            className="w-full bg-orange-400 hover:bg-orange-500 text-white font-semibold rounded-full py-3 mt-2 transition-colors cursor-pointer"
          >
            Login
          </button>
        </form>
        <div className="flex justify-between items-center mt-6 text-[#bfae9c] text-sm">
          <span>Don't have an account? <button className="text-white hover:text-orange-400 cursor-pointer" onClick={() => navigate('/register')}>Register</button></span>
        </div>
      </div>
    </div>
  );
} 