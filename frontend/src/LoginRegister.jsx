import React, { useState } from 'react';

export default function LoginRegister() {
  const [tab, setTab] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agree, setAgree] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');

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

  const handleLogin = (e) => {
    e.preventDefault();
    setEmailError(validateEmail(email));
    setPasswordError(validatePassword(password));
    // Add login logic here
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setEmailError(validateEmail(email));
    setPasswordError(validatePassword(password));
    setConfirmPasswordError(validateConfirmPassword(confirmPassword));
    // Add register logic here
  };

  return (
    <div className="min-h-screen bg-[#21170e] text-white font-sans">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 border-b border-[#3a2c1c]">
        <div className="font-bold text-xl">travelya</div>
        <div className="flex gap-8 text-sm">
          <a href="#" className="hover:text-orange-400">Home</a>
          <a href="#" className="hover:text-orange-400">Tours</a>
          <a href="#" className="hover:text-orange-400">About Us</a>
          <a href="#" className="hover:text-orange-400">Contact</a>
        </div>
        <button className="cursor-pointer bg-[#3a2c1c] hover:bg-[#4a3926] text-white px-4 py-1.5 rounded font-semibold">Login</button>
      </nav>
      <div className="max-w-xl mx-auto mt-16 px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-10 mt-6">Welcome to Syria Tours</h2>
        {/* Progress bar for Register */}
        {tab === 'register' && (
          <div className="mb-4">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm">Step 1 of 4</span>
            </div>
            <div className="w-full h-2 bg-[#3a2c1c] rounded-full overflow-hidden">
              <div className="h-2 bg-orange-400 rounded-full" style={{ width: '28%' }}></div>
            </div>
          </div>
        )}
        {/* Tabs */}
        <div className="flex gap-8 border-b border-[#3a2c1c] mb-8">
          <button
            className={`cursor-pointer pb-2 px-2 font-semibold ${tab === 'login' ? 'border-b-2 border-orange-400 text-white' : 'text-[#bfae9c]'}`}
            onClick={() => setTab('login')}
          >
            Login
          </button>
          <button
            className={`cursor-pointer pb-2 px-2 font-semibold ${tab === 'register' ? 'border-b-2 border-orange-400 text-white' : 'text-[#bfae9c]'}`}
            onClick={() => setTab('register')}
          >
            Register
          </button>
        </div>
        {/* Form */}
        {tab === 'login' ? (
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
              className="cursor-pointer w-full bg-orange-400 hover:bg-orange-500 text-white font-semibold rounded-full py-3 mt-2 transition-colors"
            >
              Login
            </button>
          </form>
        ) : (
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
              className="cursor-pointer w-full bg-orange-400 hover:bg-orange-500 text-white font-semibold rounded-full py-3 mt-2 transition-colors"
            >
              Register
            </button>
          </form>
        )}
        <div className="flex justify-between items-center mt-6 text-[#bfae9c] text-sm">
          {tab === 'login' ? (
            <span>Don't have an account? <button className="text-white hover:text-orange-400" onClick={() => setTab('register')}>Register</button></span>
          ) : (
            <span>Already have an account? <button className="text-white hover:text-orange-400" onClick={() => setTab('login')}>Login</button></span>
          )}
        </div>
      </div>
    </div>
  );
} 