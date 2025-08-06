import React, { useState } from 'react';
import Navbar from './Navbar';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
  }

  return (
    <div className="min-h-screen bg-[#21170e] text-white font-sans fade-in">
      <Navbar />
      <div className="max-w-2xl mx-auto py-16 px-6">
        <h1 className="text-4xl font-bold mb-6 text-orange-400 slide-in-up">Contact Us</h1>
        <p className="mb-8 text-lg text-[#bfae9c] slide-in-up">
          Have questions, feedback, or need help? Reach out to the Travelya team! We are here to assist travelers and travel offices with any inquiries about our platform, services, or your travel plans.
        </p>

        {/* Contact Information Section */}
        <div className="bg-[#2d2116] rounded-xl p-6 shadow-lg mb-8 flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-orange-400 mb-2">Our Contact Information</h2>
            <div className="mb-2 flex items-center gap-2">
              <span role="img" aria-label="address">📍</span>
              <span>Damascus, Syria, Main Street 123</span>
            </div>
            <div className="mb-2 flex items-center gap-2">
              <span role="img" aria-label="phone">📞</span>
              <a href="tel:+963111234567" className="hover:text-orange-400 transition">+963 11 123 4567</a>
            </div>
            <div className="mb-2 flex items-center gap-2">
              <span role="img" aria-label="email">✉️</span>
              <a href="mailto:info@syriatours.com" className="hover:text-orange-400 transition">info@Travelya.com</a>
            </div>
            <div className="mb-2 flex items-center gap-2">
              <span role="img" aria-label="clock">⏰</span>
              <span>Sun - Thu: 9:00 AM - 5:00 PM</span>
            </div>
          </div>
          {/* Google Map Embed */}
          <div className="flex-1 w-full h-48 md:h-40 rounded-lg overflow-hidden shadow-md">
            <iframe
              title="Our Location"
              src="https://www.google.com/maps?q=Damascus,+Syria&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        <div className="bg-[#2d2116] rounded-xl p-8 shadow-lg slide-in-up">
          {submitted ? (
            <div className="text-green-400 text-lg font-semibold text-center">Thank you for contacting us! We will get back to you soon.</div>
          ) : (
            <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                className="bg-[#3a2c1c] text-white rounded px-4 py-2 focus:outline-none"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                className="bg-[#3a2c1c] text-white rounded px-4 py-2 focus:outline-none"
                required
              />
              <textarea
                name="message"
                placeholder="Your Message"
                value={form.message}
                onChange={handleChange}
                className="bg-[#3a2c1c] text-white rounded px-4 py-2 focus:outline-none min-h-[120px]"
                required
              />
              <button
                type="submit"
                className="bg-orange-400 text-white px-6 py-2 rounded-lg font-semibold hover:bg-orange-500 transition animated-btn cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
} 