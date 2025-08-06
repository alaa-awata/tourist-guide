import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const isLoggedIn = Boolean(localStorage.getItem('token'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user_id');
    localStorage.removeItem('user_name');
    localStorage.removeItem('user_email');
    localStorage.removeItem('user_phone');
    localStorage.removeItem('user_role');
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-40 flex items-center justify-between px-8 py-4 border-b border-[#3a2c1c] bg-[#21170e] bg-opacity-95 backdrop-blur">
      <Link to="/" className="font-bold text-2xl tracking-tight flex items-center gap-2 text-orange-400">travelya</Link>
      <div className="flex-1 flex justify-center">
        <div className="flex gap-10">
          <Link
            to="/"
            className={`relative text-lg font-semibold px-2 py-1 transition-colors duration-200 after:content-[''] after:block after:h-0.5 after:bg-orange-400 after:transition-transform after:duration-300 after:origin-left ${location.pathname === '/' ? 'text-orange-400 after:scale-x-100' : 'text-white hover:text-orange-400 after:scale-x-0 hover:after:scale-x-100'}`}
          >
            Home
          </Link>
          <Link
            to="/search"
            className={`relative text-lg font-semibold px-2 py-1 transition-colors duration-200 after:content-[''] after:block after:h-0.5 after:bg-orange-400 after:transition-transform after:duration-300 after:origin-left ${location.pathname === '/search' ? 'text-orange-400 after:scale-x-100' : 'text-white hover:text-orange-400 after:scale-x-0 hover:after:scale-x-100'}`}
          >
            Tours
          </Link>
          <Link
            to="/aboutus"
            className={`relative text-lg font-semibold px-2 py-1 transition-colors duration-200 after:content-[''] after:block after:h-0.5 after:bg-orange-400 after:transition-transform after:duration-300 after:origin-left ${location.pathname === '/aboutus' ? 'text-orange-400 after:scale-x-100' : 'text-white hover:text-orange-400 after:scale-x-0 hover:after:scale-x-100'}`}
          >
            About Us
          </Link>
          <Link
            to="/contact"
            className={`relative text-lg font-semibold px-2 py-1 transition-colors duration-200 after:content-[''] after:block after:h-0.5 after:bg-orange-400 after:transition-transform after:duration-300 after:origin-left ${location.pathname === '/contact' ? 'text-orange-400 after:scale-x-100' : 'text-white hover:text-orange-400 after:scale-x-0 hover:after:scale-x-100'}`}
          >
            Contact
          </Link>
        </div>
      </div>
      <div className="flex gap-2">
        {isLoggedIn ? (
          <button
            onClick={handleLogout}
            className="cursor-pointer bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded font-semibold"
          >
            Logout
          </button>
        ) : (
          <>
            {location.pathname !== '/login' && (
              <Link to="/login">
                <button className={`cursor-pointer bg-[#3a2c1c] hover:bg-[#4a3926] text-white px-4 py-1.5 rounded font-semibold ${location.pathname === '/login' ? 'ring-2 ring-orange-400' : ''}`}>Login</button>
              </Link>
            )}
            {location.pathname !== '/register' && (
              <Link to="/register">
                <button className={`cursor-pointer bg-orange-400 hover:bg-orange-500 text-white px-4 py-1.5 rounded font-semibold ${location.pathname === '/register' ? 'ring-2 ring-white' : ''}`}>Sign Up</button>
              </Link>
            )}
          </>
        )}
      </div>
    </nav>
  );
} 