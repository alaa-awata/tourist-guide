import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import axios from 'axios';

export default function Register() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agree, setAgree] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const navigate = useNavigate();

  // Validation functions
  const validateEmail = (value) => {
    if (!value) return '';
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : 'Invalid email format';
  };
  const validatePassword = (value) => {
    if (!value) return '';
    return value.length >= 8 ? '' : 'Password must be at least 8 characters';
  };
  const validateConfirmPassword = (value) => {
    if (!value) return '';
    return value === password ? '' : 'Passwords do not match';
  };

  // Progress calculation
  const totalSteps = 6;
  let completedSteps = 0;
  if (fullName.trim()) completedSteps++;
  if (validateEmail(email) === '' && email.trim()) completedSteps++;
  if (phone.trim()) completedSteps++;
  if (validatePassword(password) === '' && password.trim()) completedSteps++;
  if (validateConfirmPassword(confirmPassword) === '' && confirmPassword.trim()) completedSteps++;
  if (agree) completedSteps++;
  const progressPercent = Math.round((completedSteps / totalSteps) * 100);

  // Registration handler
  const handleRegister = async (e) => {
    e.preventDefault();
    setEmailError(validateEmail(email));
    setPasswordError(validatePassword(password));
    setConfirmPasswordError(validateConfirmPassword(confirmPassword));
    if (
      !fullName.trim() ||
      validateEmail(email) ||
      !phone.trim() ||
      validatePassword(password) ||
      validateConfirmPassword(confirmPassword) ||
      !agree
    ) {
      return;
    }
    try {
      const response = await axios.post('http://localhost:5000/api/auth/register', {
        name: fullName,
        email: email,
        password: password,
        phone: phone
      });
      if (response.status === 201) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user_id', response.data._id);
        localStorage.setItem('user_name', response.data.name);
        localStorage.setItem('user_email', response.data.email);
        localStorage.setItem('user_phone', response.data.phone);
        localStorage.setItem('user_role', response.data.role);
        navigate('/');
      }
    } catch (error) {
      alert('Registration failed: ' + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div className="min-h-screen bg-[#21170e] text-white font-sans">
      {/* Navbar */}
      <Navbar />
      <div className="max-w-xl mx-auto mt-16 px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-10 mt-6">Welcome to Syria Tours</h2>
        {/* Progress bar for Register */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm">
              Step {completedSteps} of {totalSteps}
            </span>
            <span className="text-sm">{progressPercent}%</span>
          </div>
          <div className="w-full h-2 bg-[#3a2c1c] rounded-full overflow-hidden">
            <div
              className="h-2 bg-orange-400 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>
        <form className="flex flex-col gap-6 mt-6" onSubmit={handleRegister}>
          <div>
            <input
              type="text"
              placeholder="Full Name"
              className="w-full bg-[#2d2116] border border-[#5a4630] rounded-lg px-4 py-3 text-white placeholder-[#bfae9c] focus:outline-none focus:border-orange-400"
              value={fullName}
              onChange={e => setFullName(e.target.value)}
            />
          </div>
          <div>
            <input
              type="text"
              placeholder="Email"
              className="w-full bg-[#2d2116] border border-[#5a4630] rounded-lg px-4 py-3 text-white placeholder-[#bfae9c] focus:outline-none focus:border-orange-400"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            {emailError && <div className="text-red-400 text-sm mt-1">{emailError}</div>}
          </div>
          <div>
            <input
              type="text"
              placeholder="Phone Number"
              className="w-full bg-[#2d2116] border border-[#5a4630] rounded-lg px-4 py-3 text-white placeholder-[#bfae9c] focus:outline-none focus:border-orange-400"
              value={phone}
              onChange={e => setPhone(e.target.value)}
            />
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
          <div>
            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full bg-[#2d2116] border border-[#5a4630] rounded-lg px-4 py-3 text-white placeholder-[#bfae9c] focus:outline-none focus:border-orange-400"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
            />
            {confirmPasswordError && <div className="text-red-400 text-sm mt-1">{confirmPasswordError}</div>}
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="agree"
              checked={agree}
              onChange={e => setAgree(e.target.checked)}
              className="form-checkbox h-4 w-4 text-orange-400 bg-[#2d2116] border-[#5a4630] focus:ring-orange-400"
            />
            <label htmlFor="agree" className="text-[#bfae9c] text-sm">I agree to the Terms and Conditions</label>
          </div>
          <button
            type="submit"
            className="w-full bg-orange-400 hover:bg-orange-500 text-white font-semibold rounded-full py-3 mt-2 transition-colors cursor-pointer"
          >
            Register
          </button>
        </form>
        <div className="flex justify-between items-center mt-6 text-[#bfae9c] text-sm">
          <span>
            Already have an account?{' '}
            <button className="text-white hover:text-orange-400 cursor-pointer" onClick={() => navigate('/login')}>
              Login
            </button>
          </span>
        </div>
      </div>
    </div>
  );
}