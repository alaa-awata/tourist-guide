import React from 'react';
import Navbar from './Navbar';

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
    alt: 'Mountain Adventure',
  },
  {
    src: 'https://images.unsplash.com/photo-1465156799763-2c087c332922?auto=format&fit=crop&w=600&q=80',
    alt: 'Beach Party',
  },
  {
    src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
    alt: 'Tropical Beach',
  },
  {
    src: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80',
    alt: 'Desert Safari',
  },
  {
    src: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80',
    alt: 'City Tour',
  },
  {
    src: 'https://images.unsplash.com/photo-1468421870903-4df1664ac249?auto=format&fit=crop&w=600&q=80',
    alt: 'Historical Sites',
  },
];

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-[#21170e] text-white font-sans fade-in">
      <Navbar />
      <div className="max-w-4xl mx-auto py-16 px-6">
        <h1 className="text-5xl font-extrabold mb-6 text-orange-400 slide-in-up">About Us</h1>
        <p className="mb-8 text-xl text-[#e6d6c2] leading-relaxed slide-in-up">
          Welcome to <span className="text-orange-300 font-bold">Travelya</span>! Our platform is dedicated to making travel planning and management easy and efficient for both travelers and travel offices. We connect users with the best travel offices, offer a wide range of trips, and provide a seamless booking experience.
        </p>
        <div className="mb-12">
          <h2 className="text-3xl font-semibold mb-4 text-orange-300 slide-in-up">Our Services</h2>
          <ul className="list-disc pl-8 mb-6 text-[#bfae9c] text-lg space-y-2 slide-in-up">
            <li>Browse and search for a variety of trips and destinations.</li>
            <li>Book trips directly through our secure platform.</li>
            <li>Travel offices can manage their trips, bookings, and customer information.</li>
            <li>Admin dashboard for managing offices, trips, and platform statistics.</li>
            <li>User-friendly interface with modern design and smooth animations.</li>
          </ul>
        </div>
        <div className="mb-12">
          <h2 className="text-3xl font-semibold mb-4 text-orange-300 slide-in-up">Trip & Tourism Gallery</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {galleryImages.map((img, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-xl shadow-lg bg-[#2d2116] pop-in transition-all duration-300 border-2 border-transparent hover:bg-orange-400 hover:border-orange-500 hover:scale-105 group"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-48 object-cover transform group-hover:scale-110 transition duration-300 ease-in-out"
                  loading="lazy"
                />
                <div className="p-3 text-center text-[#e6d6c2] group-hover:text-white text-lg font-medium transition-colors duration-300">
                  {img.alt}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mb-12">
          <h2 className="text-3xl font-semibold mb-4 text-orange-300 slide-in-up">How Can We Help You?</h2>
          <p className="text-xl text-[#e6d6c2] leading-relaxed slide-in-up">
            Whether you are a traveler looking for your next adventure or a travel office wanting to reach more customers, <span className="text-orange-300 font-bold">Travelya</span> is here to help. Our team is committed to providing the best experience and support for all our users.
          </p>
        </div>
      </div>
    </div>
  );
} 