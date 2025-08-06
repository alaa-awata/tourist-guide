import React from 'react';
// حذف استيراد motion
// import { motion } from 'framer-motion';

export default function Footer() {
  // حذف متغير fade
  // const fade = { ... };
  return (
    <footer
      className="mt-20 py-10 px-8 border-t border-[#3a2c1c] bg-[#21170e] bg-opacity-95 text-[#e6d6c2] flex flex-col items-center justify-center"
    >
      <div className="w-full max-w-5xl flex flex-col md:flex-row md:justify-between md:items-start gap-8 mb-6">
        <div className="flex-1 flex flex-col items-center md:items-start">
          <h2 className="text-3xl font-extrabold text-orange-400 mb-2 tracking-tight">Travelya</h2>
          <p className="text-[#e6d6c2] mb-4 max-w-md text-center md:text-left">Discover the wonders of Syria with our curated tours, expert guides, and personalized travel experiences. From ancient ruins to vibrant cities, we help you explore the best of Syria safely and comfortably.</p>
          <div className="flex gap-4 mt-2">
            <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="hover:text-orange-400 transition-colors"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22.46 6c-.77.35-1.6.59-2.47.7a4.3 4.3 0 0 0 1.88-2.37 8.59 8.59 0 0 1-2.72 1.04A4.28 4.28 0 0 0 16.11 4c-2.37 0-4.29 1.92-4.29 4.29 0 .34.04.67.11.99C7.69 8.99 4.07 7.13 1.64 4.15c-.37.64-.58 1.39-.58 2.19 0 1.51.77 2.84 1.95 3.62-.72-.02-1.4-.22-1.99-.55v.06c0 2.11 1.5 3.87 3.5 4.27-.36.1-.74.16-1.13.16-.28 0-.54-.03-.8-.08.54 1.68 2.12 2.9 3.99 2.93A8.6 8.6 0 0 1 2 19.54c-.29 0-.57-.02-.85-.05A12.13 12.13 0 0 0 8.29 21.5c7.55 0 11.68-6.26 11.68-11.68 0-.18-.01-.36-.02-.54A8.18 8.18 0 0 0 24 4.59a8.36 8.36 0 0 1-2.54.7z"/></svg></a>
            <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-orange-400 transition-colors"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5A4.25 4.25 0 0 0 20.5 16.25v-8.5A4.25 4.25 0 0 0 16.25 3.5zm4.25 2.25a5.25 5.25 0 1 1 0 10.5 5.25 5.25 0 0 1 0-10.5zm0 1.5a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5zm6.25 1.25a1 1 0 1 1-2 0 1 1 0 0 1 2 0z"/></svg></a>
            <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-orange-400 transition-colors"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35C.595 0 0 .592 0 1.326v21.348C0 23.408.595 24 1.325 24h11.495v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.797.143v3.24l-1.918.001c-1.504 0-1.797.715-1.797 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.406 24 24 23.408 24 22.674V1.326C24 .592 23.406 0 22.675 0"/></svg></a>
          </div>
        </div>
        <div className="flex-1 flex flex-col items-center md:items-end gap-4">
          <div className="flex gap-8 mt-2">
            <a href="#about" className="hover:text-orange-400 transition-colors font-semibold">About Us</a>
            <a href="#contact" className="hover:text-orange-400 transition-colors font-semibold">Contact</a>
            <a href="#privacy" className="hover:text-orange-400 transition-colors font-semibold">Privacy Policy</a>
            <a href="#terms" className="hover:text-orange-400 transition-colors font-semibold">Terms of Service</a>
          </div>
          <div className="flex flex-col items-center md:items-end mt-4">
            <span className="font-semibold text-orange-300">Contact:</span>
            <span className="text-[#e6d6c2]">Email: info@syriatours.com | Phone: +963 11 123 4567</span>
          </div>
        </div>
      </div>
      <div className="text-center text-xs mt-6 text-[#bfae9c] relative z-10">© 2024 Syria Tours. All rights reserved.</div>
    </footer>
  );
} 