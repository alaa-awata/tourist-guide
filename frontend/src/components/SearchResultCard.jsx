import React from 'react';

export default function SearchResultCard({ title, desc, img, price, onViewDetails }) {
  return (
    <div className="flex bg-[#3a2c1c] rounded-xl overflow-hidden shadow-md">
      <div className="flex-1 p-6 flex flex-col justify-center">
        <h2 className="font-bold text-lg mb-1">{title}</h2>
        <p className="text-[#bfae9c] text-sm mb-2">{desc}</p>
        {price && (
          <div className="font-bold text-orange-400 mb-4 text-base">{price}</div>
        )}
        <button
          className="cursor-pointer bg-[#2d2116] hover:bg-orange-400 text-white px-4 py-2 rounded font-semibold w-fit"
          onClick={onViewDetails}
        >
          View Details
        </button>
      </div>
      <img src={img} alt={title} className="w-56 h-40 object-cover rounded-r-xl" />
    </div>
  );
} 