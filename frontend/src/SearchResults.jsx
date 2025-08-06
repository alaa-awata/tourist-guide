import React, { useState, useEffect } from 'react';
import SearchResultCard from './components/SearchResultCard';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';

const RESULTS_PER_PAGE = 2;

export default function SearchResults() {
  const [results, setResults] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [price, setPrice] = useState(50);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(0);
  const [duration, setDuration] = useState('');
  const [budget, setBudget] = useState('');
  const [category, setCategory] = useState('');
  const [climate, setClimate] = useState('');
  const [governorate, setGovernorate] = useState('');
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'grid'
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTrips = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await axios.get('http://localhost:5000/api/trips', {
          params: { page, limit: RESULTS_PER_PAGE }
        });
        setResults(response.data.trips || []);
        setTotalPages(response.data.pagination?.totalPages || 1);
      } catch (err) {
        setError('Failed to load trips.');
      } finally {
        setLoading(false);
      }
    };
    fetchTrips();
  }, [page]);

  const handlePageClick = (num) => {
    setPage(num);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleApplyFilters = async () => {
    setLoading(true);
    setError('');
    try {
      const params = {
        page,
        limit: RESULTS_PER_PAGE,
        governorate: governorate || undefined,
        category: category || undefined,
        climate: climate || undefined,
        maxPrice: maxPrice || undefined,
        minPrice: minPrice || undefined,
      };
      const response = await axios.get('http://localhost:5000/api/trips/filtered', { params });
      setResults(response.data.trips || response.data.results || []);
      setTotalPages(response.data.totalPages || Math.ceil((response.data.total || 1) / RESULTS_PER_PAGE));
    } catch (err) {
      setError('Failed to load trips.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-[#21170e] text-white font-sans flex">
        {/* Sidebar */}
        <aside className="w-80 p-8 bg-[#1a140c] flex flex-col gap-8 border-r border-[#3a2c1c] min-h-screen">
          <div>
            <h2 className="text-lg font-bold mb-6">Filter</h2>
            <div className="mb-4">
              <label className="block text-[#bfae9c] mb-1">Governorate</label>
              <select
                className="w-full bg-[#2d2116] border border-[#5a4630] rounded px-4 py-2 text-white focus:outline-none"
                value={governorate}
                onChange={e => setGovernorate(e.target.value)}
              >
                <option value="">Select Governorate</option>
                <option value="Damascus">Damascus</option>
                <option value="Rif Dimashq">Rif Dimashq</option>
                <option value="Aleppo">Aleppo</option>
                <option value="Homs">Homs</option>
                <option value="Hama">Hama</option>
                <option value="Latakia">Latakia</option>
                <option value="Tartus">Tartus</option>
                <option value="Idlib">Idlib</option>
                <option value="Deir ez-Zor">Deir ez-Zor</option>
                <option value="Raqqa">Raqqa</option>
                <option value="Hasakah">Hasakah</option>
                <option value="Daraa">Daraa</option>
                <option value="As-Suwayda">As-Suwayda</option>
                <option value="Quneitra">Quneitra</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-[#bfae9c] mb-1">Trip Type</label>
              <select
                className="w-full bg-[#2d2116] border border-[#5a4630] rounded px-4 py-2 text-white focus:outline-none"
                value={category}
                onChange={e => setCategory(e.target.value)}
              >
                <option value="">Select Type</option>
                <option value="Events">Events</option>
                <option value="Exhibitions">Exhibitions</option>
                <option value="Religious">Religious</option>
                <option value="Medical">Medical</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-[#bfae9c] mb-1">Climate</label>
              <select
                className="w-full bg-[#2d2116] border border-[#5a4630] rounded px-4 py-2 text-white focus:outline-none"
                value={climate}
                onChange={e => setClimate(e.target.value)}
              >
                <option value="">Any</option>
                <option value="Mediterranean">Mediterranean</option>
                <option value="Desert">Desert</option>
                <option value="Mountain">Mountain</option>
                <option value="Coastal">Coastal</option>
              </select>
            </div>
            <div className="mb-6">
              <label className="block text-[#bfae9c] mb-2">Price Range</label>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min="0"
                  max="500"
                  value={price}
                  onChange={e => {
                    const val = Number(e.target.value);
                    setPrice(val);
                    setMaxPrice(val);
                  }}
                  className="w-full accent-orange-400"
                />
              </div>
              <div className="mt-2 text-[#bfae9c] text-sm text-center">
                Max Price: {maxPrice} $
              </div>
            </div>
          </div>
          <button
            className="cursor-pointer w-full bg-orange-400 hover:bg-orange-500 text-white font-semibold rounded-full py-2 mt-4 transition-colors"
            onClick={handleApplyFilters}
          >
            Apply Filters
          </button>
        </aside>
        {/* Main Content */}
        <main className="flex-1 p-12">
          <h1 className="text-3xl font-bold mb-8">Search Results</h1>
          {/* View Mode Toggle */}
          <div className="flex justify-end mb-4 gap-2">
            <button
              className={`cursor-pointer p-2 rounded ${viewMode === 'list' ? 'bg-orange-400' : 'bg-[#2d2116]'}`}
              onClick={() => setViewMode('list')}
              title="List View"
            >
              {/* List SVG */}
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 5.25h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5" />
              </svg>
            </button>
            <button
              className={`cursor-pointer p-2 rounded ${viewMode === 'grid' ? 'bg-orange-400' : 'bg-[#2d2116]'}`}
              onClick={() => setViewMode('grid')}
              title="Grid View"
            >
              {/* Grid SVG */}
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 6.75h3a.75.75 0 0 0 .75-.75v-3A.75.75 0 0 0 7.5 2.25h-3a.75.75 0 0 0-.75.75v3c0 .414.336.75.75.75zm0 10.5h3a.75.75 0 0 0 .75-.75v-3a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75v3c0 .414.336.75.75.75zm10.5-10.5h3a.75.75 0 0 0 .75-.75v-3a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75v3c0 .414.336.75.75.75zm0 10.5h3a.75.75 0 0 0 .75-.75v-3a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75v3c0 .414.336.75.75.75z" />
              </svg>
            </button>
          </div>
          {loading && <div className="text-center text-[#bfae9c]">Loading...</div>}
          {error && <div className="text-center text-red-400">{error}</div>}
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-6' : 'flex flex-col gap-6'}>
            {!loading && !error && results.map((r, i) => (
              <SearchResultCard
                key={r._id || i}
                title={r.title}
                desc={r.desc}
                img={Array.isArray(r.images) ? r.images[0] : r.img}
                price={r.price}
                onViewDetails={() => navigate(`/trip/${r._id || 'damascus'}`)}
              />
            ))}
          </div>
          {/* Pagination */}
          <div className="flex justify-center items-center gap-2 mt-10">
            <button
              className="cursor-pointer w-8 h-8 flex items-center justify-center rounded-full bg-[#2d2116] text-[#bfae9c] hover:bg-orange-400 hover:text-white"
              onClick={() => handlePageClick(Math.max(1, page - 1))}
              disabled={page === 1}
            >&lt;</button>
            {[...Array(Math.min(3, totalPages)).keys()].map(num => (
              <button
                key={num + 1}
                className={`cursor-pointer w-8 h-8 flex items-center justify-center rounded-full ${
                  page === num + 1
                    ? 'bg-orange-400 text-white'
                    : 'bg-[#2d2116] text-[#bfae9c]'
                }`}
                onClick={() => handlePageClick(num + 1)}
              >{num + 1}</button>
            ))}
            {totalPages > 4 && <span className="mx-2 text-[#bfae9c]">...</span>}
            {totalPages > 3 && (
              <button
                className={`cursor-pointer w-8 h-8 flex items-center justify-center rounded-full ${
                  page === totalPages
                    ? 'bg-orange-400 text-white'
                    : 'bg-[#2d2116] text-[#bfae9c]'
                }`}
                onClick={() => handlePageClick(totalPages)}
              >{totalPages}</button>
            )}
            <button
              className="cursor-pointer w-8 h-8 flex items-center justify-center rounded-full bg-[#2d2116] text-[#bfae9c] hover:bg-orange-400 hover:text-white"
              onClick={() => handlePageClick(Math.min(totalPages, page + 1))}
              disabled={page === totalPages}
            >&gt;</button>
          </div>
        </main>
      </div>
    </>
  );
}
