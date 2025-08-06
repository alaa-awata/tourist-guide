import React, { useState } from 'react';
import { useEffect, useRef } from 'react';
import Navbar from './Navbar';
import Footer from './components/Footer';

const governorates = [
  {
    name: 'Damascus',
    img: 'https://i.pinimg.com/736x/22/e2/4e/22e24ebe1aba2da33f54ee881161bca6.jpg', // Umayyad Mosque
    overview: {
      famousPlaces: ['Umayyad Mosque', 'Old City', 'Souq Al-Hamidiyah'],
      food: ['Kibbeh', 'Yabrak', 'Shawarma'],
      tradition: 'Damascus is known for its ancient souks, traditional crafts, and vibrant street life.'
    }
  },
  {
    name: 'Aleppo',
    img: 'https://i.pinimg.com/736x/c8/5d/c8/c85dc80f9596f563c22974e011e752bf.jpg', // Aleppo Citadel
    overview: {
      famousPlaces: ['Aleppo Citadel', 'Al-Madina Souq', 'Great Mosque of Aleppo'],
      food: ['Kebab Halabi', 'Fattoush', 'Muhammara'],
      tradition: 'Aleppo is famous for its cuisine, ancient citadel, and bustling markets.'
    }
  },
  {
    name: 'Homs',
    img: 'https://i.pinimg.com/736x/62/b2/9c/62b29c1cf7641bc4da3968bd6ee49d74.jpg', // Krak des Chevaliers
    overview: {
      famousPlaces: ['Krak des Chevaliers', 'Al-Nouri Mosque'],
      food: ['Sfiha', 'Tabbouleh'],
      tradition: 'Homs is known for its medieval castles and warm hospitality.'
    }
  },
  {
    name: 'Latakia',
    img: 'https://i.pinimg.com/736x/86/9a/34/869a3400bfdb96813f1021ebade6805d.jpg', // Latakia Beach
    overview: {
      famousPlaces: ['Cote d’Azur Beach', 'Saladin Castle'],
      food: ['Seafood', 'Fattah'],
      tradition: 'Latakia is Syria’s main port and is famous for its beaches and relaxed coastal culture.'
    }
  },
  {
    name: 'Hama',
    img: 'https://i.pinimg.com/736x/94/26/ff/9426ffa69af2c4d70799ad839823bcdc.jpg', // Norias of Hama
    overview: {
      famousPlaces: ['Norias of Hama', 'Azem Palace'],
      food: ['Makdous', 'Fasoulya'],
      tradition: 'Hama is known for its ancient water wheels and beautiful riverbanks.'
    }
  },
  {
    name: 'Tartus',
    img: 'https://i.pinimg.com/736x/13/0a/00/130a00e35133bf5f8566df498d7de3e2.jpg', // Tartus Coast
    overview: {
      famousPlaces: ['Arwad Island', 'Tartus Museum'],
      food: ['Fish dishes', 'Baba Ghanoush'],
      tradition: 'Tartus is a coastal city with a rich Phoenician history.'
    }
  },
  {
    name: 'Daraa',
    img: 'https://i.pinimg.com/736x/c4/fa/55/c4fa55be0f2722aabb1e84f14153d487.jpg', // Bosra Roman Theatre
    overview: {
      famousPlaces: ['Bosra Roman Theatre'],
      food: ['Mansaf', 'Labneh'],
      tradition: 'Daraa is known for its Roman ruins and agricultural traditions.'
    }
  },
  {
    name: 'Idlib',
    img: 'https://i.pinimg.com/1200x/20/b9/01/20b90109a1ee379f20317112f59252f6.jpg', // Dead Cities
    overview: {
      famousPlaces: ['Dead Cities', 'Ebla Ruins'],
      food: ['Kibbeh', 'Cheese pastries'],
      tradition: 'Idlib is famous for its archaeological sites and olive groves.'
    }
  },
  {
    name: 'Sweida',
    img: 'https://i.pinimg.com/736x/cc/0b/24/cc0b24cb24a28cfebc6b67e5b9272a1d.jpg', // Sweida City
    overview: {
      famousPlaces: ['Ain al-Zaman Temple', 'Qanawat', 'Salkhad Castle'],
      food: ['Druze bread', 'Labneh', 'Olives'],
      tradition: 'Sweida is known for its Druze heritage, ancient ruins, and vineyards.'
    }
  },
  {
    name: 'Quneitra',
    img: 'https://i.pinimg.com/1200x/e7/de/7c/e7de7c634b58b162f179994f0680e8f4.jpg', // Quneitra
    overview: {
      famousPlaces: ['Destroyed City of Quneitra', 'Bir Ajam', 'Rafid'],
      food: ['Grilled meats', 'Fresh produce'],
      tradition: 'Quneitra is known for its history, resilience, and beautiful Golan landscapes.'
    }
  },
  {
    name: 'Raqqa',
    img: 'https://i.pinimg.com/736x/2f/f9/1f/2ff91f426cddc77f5c71e50de7585017.jpg', // Raqqa Great Mosque
    overview: {
      famousPlaces: ['Great Mosque of Raqqa', 'Qasr al-Banat', 'Old City Walls'],
      food: ['Kebab', 'Rice dishes'],
      tradition: 'Raqqa is known for its ancient Islamic architecture and Euphrates river views.'
    }
  },
  {
    name: 'Deir ez-Zor',
    img: 'https://i.pinimg.com/1200x/6b/45/43/6b4543a99425c00c7e605362a18e0aee.jpg', // Suspension Bridge
    overview: {
      famousPlaces: ['Suspension Bridge', 'Euphrates River', 'Deir ez-Zor Museum'],
      food: ['Dates', 'Fish dishes'],
      tradition: 'Deir ez-Zor is famous for its river culture, palm groves, and hospitality.'
    }
  },
  // Add more governorates as needed
];

const steps = [
  {
    title: 'Search for Tours',
    desc: 'Browse a wide selection of tours and destinations.',
    icon: (
      <svg className="w-8 h-8 text-orange-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
    ),
  },
  {
    title: 'Connect with Agencies',
    desc: 'Find and communicate with trusted travel agencies.',
    icon: (
      <svg className="w-8 h-8 text-orange-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17 20h5v-2a4 4 0 0 0-3-3.87"/><path d="M9 20H4v-2a4 4 0 0 1 3-3.87"/><circle cx="12" cy="7" r="4"/></svg>
    ),
  },
  {
    title: 'Explore Syria',
    desc: 'Embark on your unforgettable Syrian adventure.',
    icon: (
      <svg className="w-8 h-8 text-orange-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 21l-6-6"/><circle cx="11" cy="11" r="8"/></svg>
    ),
  },
];

const heroImages = [
  {
    url: 'https://i.pinimg.com/1200x/78/93/95/789395f15d5437f3bfdf608c73f0b164.jpg',
    alt: 'Syria damascus',
  },
  {
    url: 'https://i.pinimg.com/1200x/10/de/71/10de718a664627c0d880f3532c596b08.jpg',
    alt: 'Saidnaya Church',
  },

  {
    url: 'https://i.pinimg.com/736x/80/90/38/8090383b746786c3f9a4ae336605d41e.jpg',
    alt: 'Umayyad Mosque, Damascus',
  },
  {
    url: 'https://i.pinimg.com/1200x/58/53/2e/58532e1778e15e76d619b56b255b852e.jpg',
    alt: 'Hama at night',
  },
];

export default function LandingPage() {
  // Slider state
  const [current, setCurrent] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedGov, setSelectedGov] = useState(null);
  const [direction, setDirection] = useState(0);
  const [heroIndex, setHeroIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % governorates.length);
  };
  const prevSlide = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + governorates.length) % governorates.length);
  };

  return (
    <div
      className="min-h-screen bg-[#2d2116] text-white font-sans"
    >
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section
        className="relative flex justify-center items-center mt-8"
      >
        <img src={heroImages[heroIndex].url} alt={heroImages[heroIndex].alt} className="rounded-xl w-[90%] h-150 object-cover transition-all duration-700" />
        {/* Overlay for readability */}
        <div className="absolute left-1/2 top-1/2 w-[90%] h-150 -translate-x-1/2 -translate-y-1/2 rounded-xl bg-black/40 z-10"></div>
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] z-20 flex flex-col items-center text-center">
          <h1
            className="text-4xl md:text-6xl font-extrabold mb-4 text-white drop-shadow-lg tracking-tight leading-tight"
            style={{textShadow:'0 4px 24px rgba(0,0,0,0.5)'}}
          >
            Discover the Wonders of <span className="text-orange-400">Syria</span>
          </h1>
          <p
            className="text-lg md:text-2xl mb-8 text-gray-100 font-medium drop-shadow"
            style={{textShadow:'0 2px 8px rgba(0,0,0,0.4)'}}
          >
            Explore ancient ruins, vibrant cities, and breathtaking landscapes with our curated tours.
          </p>
          <div className="flex max-w-lg w-full mx-auto bg-[#3a2c1c]/80 rounded-xl overflow-hidden shadow-lg h-16">
            <span className="flex items-center px-4 text-[#bfae9c] text-xl">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </span>
            <input type="text" placeholder="Where do you want to go?" className="flex-1 px-4 py-4 text-lg bg-transparent text-white placeholder:text-[#bfae9c] focus:outline-none" />
            <button className="bg-orange-400 hover:bg-orange-500 px-8 py-4 text-lg text-white font-semibold h-full cursor-pointer">Search</button>
          </div>
        </div>
      </section>

      {/* Governorates Slider */}
      <section className="mt-20 px-8">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-10 text-orange-400 drop-shadow-lg tracking-tight">Syria's <span className="text-white">Governorates</span></h2>
        <div className="relative max-w-5xl mx-auto h-96 flex items-center justify-center">
          <button
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-[#3a2c1c] hover:bg-orange-400 text-white rounded-full w-12 h-12 flex items-center justify-center shadow-lg transition text-2xl cursor-pointer"
            onClick={prevSlide}
            aria-label="Previous"
          >
            &#8592;
          </button>
          <div className="flex items-center justify-center w-full h-full gap-0 relative">
            {governorates.map((gov, idx) => {
              // Calculate position relative to current
              const pos = idx - current;
              let style = "absolute top-1/2 -translate-y-1/2 cursor-pointer transition-all duration-500 ";
              let scale = 0.7;
              let blur = "blur-sm opacity-60";
              let z = 10;
              if (pos === 0) {
                scale = 1.15;
                blur = "";
                z = 30;
                style += "left-1/2 -translate-x-1/2 ";
              } else if (pos === -1 || (pos === governorates.length - 1 && current === 0)) {
                style += "left-1/4 -translate-x-1/2 ";
                z = 20;
              } else if (pos === 1 || (pos === -(governorates.length - 1) && current === governorates.length - 1)) {
                style += "left-3/4 -translate-x-1/2 ";
                z = 20;
              } else {
                style += "left-1/2 -translate-x-1/2 opacity-0 pointer-events-none ";
                z = 0;
              }
              return (
                <div
                  key={gov.name}
                  className={style + blur}
                  style={{ zIndex: z, scale }}
                  onClick={() => { if (pos === 0) { setSelectedGov(gov); setModalOpen(true); } }}
                >
                  <img src={gov.img} alt={gov.name} className={`rounded-2xl shadow-xl w-96 h-80 object-cover border-4 ${pos === 0 ? 'border-orange-400' : 'border-transparent'}`} />
                  <div className={`text-center mt-4 text-2xl font-bold ${pos === 0 ? 'text-orange-400' : 'text-[#bfae9c]'}`}>{gov.name}</div>
                </div>
              );
            })}
          </div>
          <button
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-[#3a2c1c] hover:bg-orange-400 text-white rounded-full w-12 h-12 flex items-center justify-center shadow-lg transition text-2xl cursor-pointer"
            onClick={nextSlide}
            aria-label="Next"
          >
            &#8594;
          </button>
        </div>
      </section>

      {/* Modal for Governorate Overview */}
      {modalOpen && selectedGov && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
          <div className="bg-[#21170e] p-8 rounded-xl w-full max-w-lg border border-[#3a2c1c] pop-in relative">
            <button
              className="absolute top-4 right-4 text-white bg-orange-400 hover:bg-orange-500 rounded-full w-8 h-8 flex items-center justify-center font-bold cursor-pointer"
              onClick={() => setModalOpen(false)}
              aria-label="Close"
            >
              &times;
            </button>
            <img src={selectedGov.img} alt={selectedGov.name} className="w-full h-48 object-cover rounded mb-4" />
            <h2 className="text-2xl font-bold mb-2 text-orange-400">{selectedGov.name}</h2>
            <div className="mb-2">
              <span className="font-semibold text-orange-300">Famous Places:</span>
              <ul className="list-disc pl-6 text-[#e6d6c2]">
                {selectedGov.overview.famousPlaces.map((place, i) => (
                  <li key={i}>{place}</li>
                ))}
              </ul>
            </div>
            <div className="mb-2">
              <span className="font-semibold text-orange-300">Famous Food:</span>
              <ul className="list-disc pl-6 text-[#e6d6c2]">
                {selectedGov.overview.food.map((food, i) => (
                  <li key={i}>{food}</li>
                ))}
              </ul>
            </div>
            <div className="mb-2">
              <span className="font-semibold text-orange-300">Tradition:</span>
              <p className="text-[#e6d6c2]">{selectedGov.overview.tradition}</p>
            </div>
          </div>
        </div>
      )}


      {/* Footer */}
      <Footer />
    </div>
  );
} 