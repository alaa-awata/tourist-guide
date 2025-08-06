import React, { useState, useEffect } from 'react';
import axios from 'axios';


const tripsData = [
  { destination: 'Damascus City Tour', duration: '3 Days', status: 'Active' },
  { destination: 'Aleppo Historical Sites', duration: '2 Days', status: 'Inactive' },
  { destination: 'Palmyra Desert Safari', duration: '4 Days', status: 'Active' },
  { destination: 'Coastal Beach Holiday', duration: '5 Days', status: 'Active' },
  { destination: 'Krak des Chevaliers Visit', duration: '1 Day', status: 'Active' },
];

export default function AdminDashboard() {
  const [officeSearch, setOfficeSearch] = useState('');
  const [tripSearch, setTripSearch] = useState('');
  const [tripFilter, setTripFilter] = useState('All');
  const [activeSection, setActiveSection] = useState('Dashboard');
  const [tripEditIdx, setTripEditIdx] = useState(null);
  const [trips, setTrips] = useState([]);
  const [officeModalOpen, setOfficeModalOpen] = useState(false);
  const [newOffice, setNewOffice] = useState({
    name: '',
    email: '',
    contact: '',
    password: '',
  });
  const [offices, setOffices] = useState([]);

  useEffect(() => {
    // Fetch office users from backend
    const fetchOffices = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/auth/offices');
        setOffices(res.data);
      } catch (err) {
        console.error('Error fetching offices:', err);
      }
    };
    fetchOffices();

    // Fetch trips from backend
    const fetchTrips = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/trips');
        setTrips(res.data.trips);
      } catch (err) {
        console.error('Error fetching trips:', err);
      }
    };
    fetchTrips();
  }, []);
  const filteredOffices = offices.filter(o =>
    o.name.toLowerCase().includes(officeSearch.toLowerCase())
  );
  // Remove static tripsData and filteredTrips logic, use real trips

  // Statistics data
  const stats = [
    { label: 'Total Trips', value: '1,234' },
    { label: 'Number of Offices', value: '50' },
    { label: 'Total Booked Trips', value: '876' },
    { label: 'Overall Statistics', value: '92%' },
  ];
  // Bar chart data
  const chartData = [
    { month: 'Jan', value: 2 },
    { month: 'Feb', value: 4 },
    { month: 'Mar', value: 6 },
    { month: 'Apr', value: 2 },
    { month: 'May', value: 4 },
    { month: 'Jun', value: 5 },
    { month: 'Jul', value: 4 },
  ];
  const maxChartValue = Math.max(...chartData.map(d => d.value));

  // Function to create an office account
  const createOffice = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', {
        name: newOffice.name,
        email: newOffice.email,
        phone: newOffice.contact,
        password: newOffice.password,
        role: 'office',
      });
      setOffices([...offices, res.data]);
      setNewOffice({ name: '', email: '', contact: '', password: '' });
      setOfficeModalOpen(false);
    } catch (err) {
      alert(err.response?.data?.message || 'Error creating office account');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user_id');
    localStorage.removeItem('user_name');
    localStorage.removeItem('user_email');
    localStorage.removeItem('user_phone');
    localStorage.removeItem('user_role');
    window.location.href = '/'; // This will redirect and reload the page
  };

  return (
    <div className="min-h-screen flex bg-[#21170e] text-white font-sans">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 w-64 h-screen bg-[#1a140c] p-6 flex flex-col gap-4 z-30">
        <div className="text-lg font-bold mb-8">Admin Panel</div>
        <nav className="flex flex-col gap-2">
          <button
            className={`flex items-center gap-3 px-3 py-2 rounded font-semibold focus:outline-none ${activeSection === 'Dashboard' ? 'bg-[#2d2116] text-white' : 'hover:bg-[#2d2116] text-[#bfae9c]'} cursor-pointer`}
            onClick={() => setActiveSection('Dashboard')}
          >
            <span><svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/></svg></span>
            Dashboard
          </button>
          <button
            className={`flex items-center gap-3 px-3 py-2 rounded font-semibold focus:outline-none ${activeSection === 'Offices' ? 'bg-[#2d2116] text-white' : 'hover:bg-[#2d2116] text-[#bfae9c]'} cursor-pointer`}
            onClick={() => setActiveSection('Offices')}
          >
            <span><svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M16 3v4"/><path d="M8 3v4"/></svg></span>
            Offices
          </button>
          <button
            className={`flex items-center gap-3 px-3 py-2 rounded font-semibold focus:outline-none ${activeSection === 'Trips' ? 'bg-[#2d2116] text-white' : 'hover:bg-[#2d2116] text-[#bfae9c]'} cursor-pointer`}
            onClick={() => setActiveSection('Trips')}
          >
            <span><svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 19V6"/><path d="M5 12l7-7 7 7"/></svg></span>
            Trips
          </button>
        </nav>
        <button
          className="mt-auto bg-red-600 hover:bg-red-700 text-white font-semibold rounded px-4 py-2 w-full cursor-pointer"
          onClick={handleLogout}
        >
          Logout
        </button>
      </aside>
      {/* Main Content */}
      <main className="flex-1 p-10 fade-in ml-64">
        <h1 className="text-3xl font-bold mb-8"> Dashboard Overview</h1>
        {/* Dashboard Section */}
        {activeSection === 'Dashboard' && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8 slide-in-up">
              {stats.map(stat => (
                <div key={stat.label} className="bg-[#21170e] border border-[#3a2c1c] rounded-xl p-6 flex flex-col items-start">
                  <div className="text-[#bfae9c] text-sm mb-2">{stat.label}</div>
                  <div className="text-2xl font-bold">{stat.value}</div>
                </div>
              ))}
            </div>
            <div className="bg-[#21170e] border border-[#3a2c1c] rounded-xl p-8 slide-in-up">
              <div className="mb-4">
                <div className="text-lg font-semibold">Trips Over Time</div>
                <div className="text-3xl font-bold">1,234</div>
                <div className="text-[#bfae9c] text-sm">Last 12 Months <span className="text-green-400 font-semibold">+12%</span></div>
              </div>
              {/* Simple Bar Chart */}
              <div className="flex items-end gap-6 h-40 mt-6">
                {chartData.map((d, i) => (
                  <div key={d.month} className="flex flex-col items-center justify-end h-full">
                    <div
                      className="w-10 rounded-t bg-[#3a2c1c]"
                      style={{ height: `${(d.value / maxChartValue) * 100}%`, minHeight: '20px' }}
                    ></div>
                    <div className="mt-2 text-[#bfae9c] text-sm">{d.month}</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
        {/* Offices Section */}
        {activeSection === 'Offices' && (
          <section className="mb-12 slide-in-up">
            <div className="mb-4">
              <input
                type="text"
                placeholder="Search"
                value={officeSearch}
                onChange={e => setOfficeSearch(e.target.value)}
                className="w-full bg-[#3a2c1c] text-white placeholder-[#bfae9c] rounded-lg px-6 py-3 focus:outline-none"
              />
            </div>
            <div className="overflow-x-auto rounded-xl border border-[#3a2c1c]">
              <table className="min-w-full text-left">
                <thead className="bg-[#2d2116] text-[#bfae9c]">
                  <tr>
                    <th className="px-6 py-3 font-medium">Office Name</th>
                    <th className="px-6 py-3 font-medium">Contact</th>
                    <th className="px-6 py-3 font-medium">Email</th>
                    <th className="px-6 py-3 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOffices.map((office, idx) => (
                    <tr key={office.name} className="border-b border-[#3a2c1c]">
                      <td className="px-6 py-4">{office.name}</td>
                      <td className="px-6 py-4">{office.phone}</td>
                      <td className="px-6 py-4">{office.email}</td>
                      <td className="px-6 py-4">
                        <button
                          className="bg-orange-400 text-white px-4 py-1 rounded font-semibold hover:bg-orange-500 transition animated-btn cursor-pointer"
                          onClick={() => {
                            const newOffices = offices.filter((_, i) => i !== idx);
                            setOffices(newOffices);
                          }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex mt-4">
              <button
                className="bg-orange-400 text-white px-6 py-2 rounded-lg font-semibold hover:bg-orange-500 transition animated-btn cursor-pointer"
                onClick={() => setOfficeModalOpen(true)}
              >
                Add New Office
              </button>
            </div>
            {/* Modal for adding new office */}
            {officeModalOpen && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                <div className="bg-[#21170e] p-8 rounded-xl w-full max-w-md border border-[#3a2c1c] pop-in">
                  <h2 className="text-xl font-bold mb-4">Add New Office</h2>
                  <form
                    onSubmit={createOffice}
                    className="flex flex-col gap-4"
                  >
                    <input
                      type="text"
                      placeholder="Office Name"
                      value={newOffice.name}
                      onChange={e => setNewOffice({ ...newOffice, name: e.target.value })}
                      className="bg-[#3a2c1c] text-white rounded px-4 py-2 focus:outline-none"
                      required
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      value={newOffice.email}
                      onChange={e => setNewOffice({ ...newOffice, email: e.target.value })}
                      className="bg-[#3a2c1c] text-white rounded px-4 py-2 focus:outline-none"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Contact"
                      value={newOffice.contact}
                      onChange={e => setNewOffice({ ...newOffice, contact: e.target.value })}
                      className="bg-[#3a2c1c] text-white rounded px-4 py-2 focus:outline-none"
                      required
                    />
                    <input
                      type="password"
                      placeholder="Password"
                      value={newOffice.password}
                      onChange={e => setNewOffice({ ...newOffice, password: e.target.value })}
                      className="bg-[#3a2c1c] text-white rounded px-4 py-2 focus:outline-none"
                      required
                    />
                    <div className="flex gap-4 mt-2">
                      <button
                        type="submit"
                        className="bg-orange-400 text-white px-6 py-2 rounded-lg font-semibold hover:bg-orange-500 transition animated-btn cursor-pointer"
                      >
                        Add Office
                      </button>
                      <button
                        type="button"
                        className="bg-[#3a2c1c] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#4a3826] transition animated-btn cursor-pointer"
                        onClick={() => setOfficeModalOpen(false)}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </section>
        )}
        {/* Trips Section */}
        {activeSection === 'Trips' && (
          <section className="slide-in-up">
            <div className="mb-4 flex flex-col gap-2">
              <input
                type="text"
                placeholder="Search by title"
                value={tripSearch}
                onChange={e => setTripSearch(e.target.value)}
                className="w-full bg-[#3a2c1c] text-white placeholder-[#bfae9c] rounded-lg px-6 py-3 focus:outline-none"
              />
            </div>
            <div className="overflow-x-auto rounded-xl border border-[#3a2c1c]">
              <table className="min-w-full text-left">
                <thead className="bg-[#2d2116] text-[#bfae9c]">
                  <tr>
                    <th className="px-6 py-3 font-medium">Title</th>
                    <th className="px-6 py-3 font-medium">Office Name</th>
                    <th className="px-6 py-3 font-medium">Created At</th>
                    <th className="px-6 py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {trips
                    .filter(trip => trip.title.toLowerCase().includes(tripSearch.toLowerCase()))
                    .map(trip => (
                      <tr key={trip._id} className="border-b border-[#3a2c1c]">
                        <td className="px-6 py-4">{trip.title}</td>
                        <td className="px-6 py-4">{trip.createdBy?.name || 'N/A'}</td>
                        <td className="px-6 py-4">{new Date(trip.createdAt).toLocaleDateString()}</td>
                        <td className="px-6 py-4">{trip.status}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>
    </div>
  );
} 