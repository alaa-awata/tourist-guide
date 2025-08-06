import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import axios from 'axios';

const bookings = [
  { user: 'Sophia Bennett', seats: 1, trip: 'City Tour', date: '2024-07-15', status: 'Confirmed' },
  { user: 'Ethan Walker', seats: 4, trip: 'Mountain Hike', date: '2024-08-20', status: 'Pending' },
  { user: 'Olivia Hayes', seats: 4, trip: 'Beach Vacation', date: '2024-09-05', status: 'Confirmed' },
  { user: 'Liam Reed', seats: 6, trip: 'Safari Adventure', date: '2024-10-10', status: 'Cancelled' },
  { user: 'Ava Coleman', seats: 11, trip: 'Cultural Trip', date: '2024-11-22', status: 'Confirmed' },
];

const trips = [
  { name: 'City Tour', location: 'Travel Adventures Inc.', date: '2024-07-15', status: 'Approved' },
  { name: 'Mountain Hike', location: 'Global Tours Ltd.', date: '2024-08-20', status: 'Declined' },
  { name: 'Beach Vacation', location: 'Explore More Agency', date: '2024-09-05', status: 'Approved' },
  { name: 'Safari Adventure', location: 'Journey Makers Co.', date: '2024-10-10', status: 'Waiting' },
  { name: 'Cultural Trip', location: 'Wanderlust Expeditions', date: '2024-11-22', status: 'Approved' },
];

const statCards = [
  { label: 'Visitors', value: '12,345' },
  { label: 'Bookings', value: '6,789' },
  { label: 'Trips', value: '1,234' },
];

const tripTabs = ['All', 'Approved', 'Declined', 'Waiting'];

const statusOptions = ['All', 'Pending', 'Confirmed', 'Cancelled'];
const dateOptions = [
  { label: 'Last Week', value: 'lastWeek' },
  { label: 'Last Month', value: 'lastMonth' },
  { label: 'Last 3 Months', value: 'last3Months' },
  { label: 'All Time', value: 'all' },
];

function filterByDate(bookings, dateFilter) {
  if (dateFilter === 'all') return bookings;
  const now = new Date();
  return bookings.filter(b => {
    const bookingDate = new Date(b.date);
    if (dateFilter === 'lastWeek') {
      const lastWeek = new Date(now);
      lastWeek.setDate(now.getDate() - 7);
      return bookingDate >= lastWeek && bookingDate <= now;
    }
    if (dateFilter === 'lastMonth') {
      const lastMonth = new Date(now);
      lastMonth.setMonth(now.getMonth() - 1);
      return bookingDate >= lastMonth && bookingDate <= now;
    }
    if (dateFilter === 'last3Months') {
      const last3Months = new Date(now);
      last3Months.setMonth(now.getMonth() - 3);
      return bookingDate >= last3Months && bookingDate <= now;
    }
    return true;
  });
}

function LocationPicker({ value, onChange }) {
  // Default to Syria
  const [position, setPosition] = useState(value || [34.8021, 38.9968]);
  useMapEvents({
    click(e) {
      setPosition([e.latlng.lat, e.latlng.lng]);
      onChange([e.latlng.lat, e.latlng.lng]);
    },
  });
  return <Marker position={position} />;
}

export default function AdminDashboard() {
  const [tripTab, setTripTab] = useState('All');
  const [activeSection, setActiveSection] = useState('Dashboard');
  const [statusFilter, setStatusFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('all');
  const [showStatusMenu, setShowStatusMenu] = useState(false);
  const [showDateMenu, setShowDateMenu] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    climate: '',
    governorate: '',
    status: '',
    price: '',
    location: [34.8021, 38.9968],
  });
  const [trips, setTrips] = useState([]);
  const [loadingTrips, setLoadingTrips] = useState(false);
  const [errorTrips, setErrorTrips] = useState('');
  const [bookings, setBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [errorBookings, setErrorBookings] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [tripToDelete, setTripToDelete] = useState(null);
  const [deleteError, setDeleteError] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editTripId, setEditTripId] = useState(null);
  const [formError, setFormError] = useState('');
  const [statusUpdateError, setStatusUpdateError] = useState('');
  const [statusUpdateSuccess, setStatusUpdateSuccess] = useState('');
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchTrips = async () => {
      setLoadingTrips(true);
      setErrorTrips('');
      try {
        const response = await axios.get('http://localhost:5000/api/trips');
        setTrips(response.data.trips || []);
      } catch (err) {
        setErrorTrips('Failed to load trips.');
      } finally {
        setLoadingTrips(false);
      }
    };
    fetchTrips();

    const fetchBookings = async () => {
      setLoadingBookings(true);
      setErrorBookings('');
      try {
        const response = await axios.get('http://localhost:5000/api/bookings');
        setBookings(response.data.bookings || []);
      } catch (err) {
        setErrorBookings('Failed to load bookings.');
      } finally {
        setLoadingBookings(false);
      }
    };
    fetchBookings();
  }, []);

  const handleDeleteTrip = async (id) => {
    const token = localStorage.getItem('token');
    setDeleteError('');
    try {
      await axios.delete(`http://localhost:5000/api/trips/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTrips(trips => trips.filter(t => t._id !== id));
      setShowDeleteModal(false);
      setTripToDelete(null);
    } catch (err) {
      setDeleteError('Failed to delete trip.');
    }
  };

  const handleEditClick = async (id) => {
    setFormError('');
    setIsEditing(true);
    setEditTripId(id);
    setActiveSection('Form');
    try {
      const response = await axios.get(`http://localhost:5000/api/trips/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const trip = response.data.trip || response.data;
      setFormData({
        title: trip.title || '',
        description: trip.description || '',
        category: trip.category || '',
        climate: trip.climate || '',
        governorate: trip.governorate || '',
        status: trip.status || '',
        price: trip.price || '',
        images: trip.images || [],
        location: trip.location && Array.isArray(trip.location)
          ? trip.location
          : (trip.location && trip.location.lat && trip.location.lng
            ? [trip.location.lat, trip.location.lng]
            : [34.8021, 38.9968]),
        address: trip.location && trip.location.address ? trip.location.address : '',
      });
    } catch (err) {
      setFormError('Failed to fetch trip data.');
    }
  };

  const handleFormChange = (field, value) => {
    setFormData(f => ({ ...f, [field]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    try {
      if (isEditing && editTripId) {
        // Update
        await axios.put(`http://localhost:5000/api/trips/${editTripId}`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setTrips(trips => trips.map(t => t._id === editTripId ? { ...t, ...formData } : t));
      } else {
        // Create (existing logic, if any)
      }
      setIsEditing(false);
      setEditTripId(null);
      setFormData({
        title: '', description: '', category: '', climate: '', governorate: '', status: '', price: '', images: [], location: [34.8021, 38.9968], address: ''
      });
      setActiveSection('Trips');
    } catch (err) {
      setFormError('Failed to update trip.');
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditTripId(null);
    setFormData({
      title: '', description: '', category: '', climate: '', governorate: '', status: '', price: '', images: [], location: [34.8021, 38.9968], address: ''
    });
    setFormError('');
    setActiveSection('Trips');
  };

  const handleStatusChange = async (bookingId, newStatus) => {
    setStatusUpdateError('');
    setStatusUpdateSuccess('');
    try {
      const response = await axios.patch(`http://localhost:5000/api/bookings/${bookingId}/status`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Update the bookings state with the updated booking
      setBookings(bookings =>
        bookings.map(booking =>
          booking._id === bookingId
            ? { ...booking, status: newStatus }
            : booking
        )
      );

      setStatusUpdateSuccess(`Booking status updated to ${newStatus}`);

      // Clear success message after 3 seconds
      setTimeout(() => setStatusUpdateSuccess(''), 3000);
    } catch (err) {
      setStatusUpdateError('Failed to update booking status.');
      console.error('Status update error:', err);
    }
  };

  const handleImageUpload = (e) => {
    const files = e.target.files;
    if (!files) return;
  
    const fileArray = Array.from(files); // نأخذ الصور كـ File[]
    setFormData((prev) => ({
      ...prev,
      images: fileArray, // خزّن الملفات مباشرة
    }));
  };

  let filteredBookings = bookings;
  if (statusFilter !== 'All') {
    filteredBookings = filteredBookings.filter(b => b.status.toLowerCase() === statusFilter.toLowerCase());
  }
  filteredBookings = filterByDate(filteredBookings, dateFilter);

  let filteredTrips = trips;
  if (tripTab !== 'All') {
    filteredTrips = trips.filter(t => t.status === tripTab);
  }

  const handleUpdateTrip = async () => {
    setFormError('');
    try {
      // Prepare FormData and send PUT request for update
      const formDataToSend = new FormData();
      formDataToSend.append('title', formData.title);
      formDataToSend.append('description', formData.description);
      formDataToSend.append('category', formData.category);
      formDataToSend.append('climate', formData.climate);
      formDataToSend.append('governorate', formData.governorate);
      formDataToSend.append('price', formData.price);
      // formDataToSend.append('status', formData.status || 'pending');
      formDataToSend.append('address', formData.address || '');
      formDataToSend.append('location', JSON.stringify({
        type: 'Point',
        coordinates: [formData.location[1], formData.location[0]], // [lng, lat]
        address: formData.address
      }));

      // Images
      // if (formData.images && formData.images.length > 0) {
      //   formData.images.forEach((file) => {
      //     formDataToSend.append('images', file);
      //   });
      // }

      await axios.put(`http://localhost:5000/api/trips/${editTripId}`, formDataToSend, {
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' }
      });
      // Update trips state, reset form, etc.
      setIsEditing(false);
      setEditTripId(null);
      setFormData({
        title: '', description: '', category: '', climate: '', governorate: '', status: '', price: '', images: [], location: [34.8021, 38.9968], address: ''
      });
      setActiveSection('Trips');
    } catch (err) {
      setFormError('Failed to update trip.');
    }
  };

  const handleSubmitNewTrip = async () => {
    setFormError('');
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('title', formData.title);
      formDataToSend.append('description', formData.description);
      formDataToSend.append('category', formData.category);
      formDataToSend.append('climate', formData.climate);
      formDataToSend.append('governorate', formData.governorate);
      formDataToSend.append('price', formData.price);
      formDataToSend.append('status', formData.status || 'pending');
      formDataToSend.append('address', formData.address || '');
      formDataToSend.append('location', JSON.stringify({
        lat: formData.location[0],
        lng: formData.location[1]
      }));

      // Images
      if (formData.images && formData.images.length > 0) {
        formData.images.forEach((file) => {
          formDataToSend.append('images', file);
        });
      }

      await axios.post(`http://localhost:5000/api/trips`, formDataToSend, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      });

      // Reset form
      setFormData({
        title: '',
        description: '',
        category: '',
        climate: '',
        governorate: '',
        price: '',
        images: [],
        location: [34.8021, 38.9968],
        address: '',
        status: ''
      });
      setActiveSection('Trips');
    } catch (err) {
      console.error(err);
      setFormError('Failed to create trip.');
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
            <span><svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2" /></svg></span>
            Dashboard
          </button>
          <button
            className={`flex items-center gap-3 px-3 py-2 rounded font-semibold focus:outline-none ${activeSection === 'Bookings' ? 'bg-[#2d2116] text-white' : 'hover:bg-[#2d2116] text-[#bfae9c]'} cursor-pointer`}
            onClick={() => setActiveSection('Bookings')}
          >
            <span><svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="13" rx="2" /><path d="M16 3v4" /><path d="M8 3v4" /></svg></span>
            Bookings
          </button>
          <button
            className={`flex items-center gap-3 px-3 py-2 rounded font-semibold focus:outline-none ${activeSection === 'Trips' ? 'bg-[#2d2116] text-white' : 'hover:bg-[#2d2116] text-[#bfae9c]'} cursor-pointer`}
            onClick={() => setActiveSection('Trips')}
          >
            <span><svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 19V6" /><path d="M5 12l7-7 7 7" /></svg></span>
            Trips
          </button>
          <button
            className={`flex items-center gap-3 px-3 py-2 rounded font-semibold focus:outline-none ${activeSection === 'Form' ? 'bg-[#2d2116] text-white' : 'hover:bg-[#2d2116] text-[#bfae9c]'} cursor-pointer`}
            onClick={() => setActiveSection('Form')}
          >
            <span><svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 19V6" /><circle cx="12" cy="12" r="10" /></svg></span>
            Form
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
      <main className="flex-1 p-10 ml-64">
        {/* Search */}
        <div className="mb-8">
          <input type="text" placeholder="Search offices, bookings, or trips" className="w-full bg-[#2d2116] text-white placeholder-[#bfae9c] rounded-lg px-6 py-3 focus:outline-none" />
        </div>
        {/* Dashboard Title */}
        <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
        {/* Stat Cards */}
        {activeSection === 'Dashboard' && (
          <div className="flex gap-8 mb-12">
            {statCards.map(card => (
              <div key={card.label} className="flex-1 bg-[#21170e] border border-[#3a2c1c] rounded-xl p-6 flex flex-col items-center">
                <div className="text-[#bfae9c] text-sm mb-2">{card.label}</div>
                <div className="text-2xl font-bold">{card.value}</div>
              </div>
            ))}
          </div>
        )}
        {/* Bookings Table */}
        {activeSection === 'Bookings' && (
          <div className="mb-12">
            <h2 className="text-xl font-semibold mb-4">Bookings</h2>
            {statusUpdateError && <div className="text-red-400 mb-4">{statusUpdateError}</div>}
            {statusUpdateSuccess && <div className="text-green-400 mb-4">{statusUpdateSuccess}</div>}
            <div className="flex gap-4 mb-4 relative">
              {/* Date Filter */}
              <div className="relative">
                <button
                  className="bg-[#2d2116] text-[#bfae9c] px-4 py-2 rounded flex items-center gap-2 cursor-pointer"
                  onClick={() => setShowDateMenu(v => !v)}
                  type="button"
                >
                  <span>Date</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" /></svg>
                </button>
                {showDateMenu && (
                  <div className="absolute left-0 mt-2 bg-[#2d2116] border border-[#3a2c1c] rounded shadow-lg z-10 min-w-[160px]">
                    {dateOptions.map(opt => (
                      <button
                        key={opt.value}
                        className={`block w-full text-left px-4 py-2 text-sm ${dateFilter === opt.value ? 'bg-orange-400 text-white' : 'text-[#bfae9c] hover:bg-[#3a2c1c]'} cursor-pointer`}
                        onClick={() => { setDateFilter(opt.value); setShowDateMenu(false); }}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              {/* Status Filter */}
              <div className="relative">
                <button
                  className="bg-[#2d2116] text-[#bfae9c] px-4 py-2 rounded flex items-center gap-2 cursor-pointer"
                  onClick={() => setShowStatusMenu(v => !v)}
                  type="button"
                >
                  <span>Status</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" /></svg>
                </button>
                {showStatusMenu && (
                  <div className="absolute left-0 mt-2 bg-[#2d2116] border border-[#3a2c1c] rounded shadow-lg z-10 min-w-[120px]">
                    {statusOptions.map(opt => (
                      <button
                        key={opt}
                        className={`block w-full text-left px-4 py-2 text-sm ${statusFilter === opt ? 'bg-orange-400 text-white' : 'text-[#bfae9c] hover:bg-[#3a2c1c]'} cursor-pointer`}
                        onClick={() => { setStatusFilter(opt); setShowStatusMenu(false); }}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
            {loadingBookings ? (
              <div className="text-orange-400 mt-4">Loading bookings...</div>
            ) : errorBookings ? (
              <div className="text-red-400 mt-4">{errorBookings}</div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-[#3a2c1c]">
                <table className="min-w-full text-left">
                  <thead className="bg-[#2d2116] text-[#bfae9c]">
                    <tr>
                      <th className="px-6 py-3 font-semibold">Trip Name</th>
                      <th className="px-6 py-3 font-semibold">User Name</th>
                      <th className="px-6 py-3 font-semibold">Seats Booked</th>
                      <th className="px-6 py-3 font-semibold">Total Price</th>
                      <th className="px-6 py-3 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((b, i) => (
                      <tr key={b._id || i} className="border-t border-[#3a2c1c]">
                        <td className="px-6 py-3">{b.tripId && b.tripId.title ? b.tripId.title : ''}</td>
                        <td className="px-6 py-3">{b.userId && b.userId.name ? b.userId.name : ''}</td>
                        <td className="px-6 py-3">{b.seatsBooked}</td>
                        <td className="px-6 py-3">{b.totalPrice}</td>
                        <td className="px-6 py-3">
                          <select
                            value={b.status}
                            onChange={(e) => handleStatusChange(b._id, e.target.value)}
                            className={`px-3 py-1 rounded-full text-xs font-semibold border-0 ${b.status === 'Confirmed'
                                ? 'bg-green-600 text-white'
                                : b.status === 'Pending'
                                  ? 'bg-yellow-600 text-white'
                                  : 'bg-red-600 text-white'
                              } cursor-pointer`}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Confirmed">Confirmed</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
        {/* Trips Table */}
        {activeSection === 'Trips' && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Trips</h2>
            <div className="flex gap-8 mb-2 border-b border-[#3a2c1c]">
              {tripTabs.map(tab => (
                <button
                  key={tab}
                  className={`pb-2 px-2 font-semibold ${tripTab === tab ? 'border-b-2 border-orange-400 text-white' : 'text-[#bfae9c]'} cursor-pointer`}
                  onClick={() => setTripTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
            {loadingTrips ? (
              <div className="text-orange-400 mt-4">Loading trips...</div>
            ) : errorTrips ? (
              <div className="text-red-400 mt-4">{errorTrips}</div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-[#3a2c1c] mt-4">
                <table className="min-w-full text-left">
                  <thead className="bg-[#2d2116] text-[#bfae9c]">
                    <tr>
                      <th className="px-6 py-3 font-semibold">Title</th>
                      <th className="px-6 py-3 font-semibold">Description</th>
                      <th className="px-6 py-3 font-semibold">Image</th>
                      <th className="px-6 py-3 font-semibold">Status</th>
                      <th className="px-6 py-3 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTrips.map((t, i) => (
                      <tr key={t._id || i} className="border-t border-[#3a2c1c]">
                        <td className="px-6 py-3">{t.title}</td>
                        <td className="px-6 py-3">{t.description ? `${t.description.slice(0, 30)}${t.description.length > 30 ? '...' : ''}` : ''}</td>
                        <td className="px-6 py-3">
                          {t.images && t.images.length > 0 ? (
                            <img src={t.images[0]} alt="trip" className="w-16 h-16 object-cover rounded" />
                          ) : (
                            <span className="text-[#bfae9c]">No image</span>
                          )}
                        </td>
                        <td className="px-6 py-3">
                          <span className={`px-4 py-1 rounded-full text-xs font-semibold ${t.status === 'Approved' ? 'bg-[#2d2116] text-green-400' : t.status === 'Declined' ? 'bg-[#2d2116] text-red-400' : t.status === 'Waiting' ? 'bg-[#2d2116] text-yellow-400' : ''}`}>{t.status}</span>
                        </td>
                        <td className="px-6 py-3">
                          <button className="bg-orange-400 hover:bg-orange-500 text-white font-semibold rounded px-3 py-1 mr-2 cursor-pointer" onClick={() => handleEditClick(t._id)}>Edit</button>
                          <button className="bg-red-500 hover:bg-red-600 text-white font-semibold rounded px-3 py-1 cursor-pointer" onClick={() => { setTripToDelete(t._id); setShowDeleteModal(true); }}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
        {activeSection === 'Form' && (
          <div className="max-w-2xl mx-auto bg-[#2d2116] p-8 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold mb-6">{isEditing ? 'Edit Tour' : 'Add New Tour'}</h2>
            {formError && <div className="text-red-400 mb-4">{formError}</div>}
            <form className="flex flex-col gap-4">
              <input className="bg-[#1a140c] border border-[#3a2c1c] rounded px-4 py-2 text-white placeholder-[#bfae9c]" placeholder="Title" value={formData.title} onChange={e => handleFormChange('title', e.target.value)} />
              <textarea className="bg-[#1a140c] border border-[#3a2c1c] rounded px-4 py-2 text-white placeholder-[#bfae9c]" placeholder="Description" value={formData.description} onChange={e => handleFormChange('description', e.target.value)} />
              <input className="bg-[#1a140c] border border-[#3a2c1c] rounded px-4 py-2 text-white placeholder-[#bfae9c]" placeholder="Category" value={formData.category} onChange={e => handleFormChange('category', e.target.value)} />
              <input className="bg-[#1a140c] border border-[#3a2c1c] rounded px-4 py-2 text-white placeholder-[#bfae9c]" placeholder="Climate" value={formData.climate} onChange={e => handleFormChange('climate', e.target.value)} />
              <input className="bg-[#1a140c] border border-[#3a2c1c] rounded px-4 py-2 text-white placeholder-[#bfae9c]" placeholder="Governorate" value={formData.governorate} onChange={e => handleFormChange('governorate', e.target.value)} />
              <input className="bg-[#1a140c] border border-[#3a2c1c] rounded px-4 py-2 text-white placeholder-[#bfae9c]" type='number' placeholder="Price" value={formData.price} onChange={e => handleFormChange('price', e.target.value)} />
              {/* Images array display/edit */}
              <div>
                <label className="block text-[#bfae9c] mb-2">Images</label>
                <div className="flex gap-2 flex-wrap mb-2">
                  {formData.images && formData.images.length > 0 && formData.images.map((img, idx) => (
                    <img key={idx} src={img} alt="trip" className="w-16 h-16 object-cover rounded" />
                  ))}
                </div>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  className="bg-[#1a140c] border border-[#3a2c1c] rounded px-4 py-2 text-white mt-2 cursor-pointer"
                  onChange={handleImageUpload}
                />
              </div>
              <div>
                <label className="block text-[#bfae9c] mb-2">Location (click on the map)</label>
                <MapContainer center={formData.location} zoom={7} style={{ height: 300, width: '100%' }} className="rounded-xl z-0">
                  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                  <LocationPicker value={formData.location} onChange={loc => handleFormChange('location', loc)} />
                </MapContainer>
                <div className="mt-2 text-[#bfae9c] text-sm">Lat: {formData.location[0]}, Lng: {formData.location[1]}</div>
                <input className="bg-[#1a140c] border border-[#3a2c1c] rounded px-4 py-2 text-white placeholder-[#bfae9c] mt-2" placeholder="Address" value={formData.address || ''} onChange={e => handleFormChange('address', e.target.value)} />
              </div>
              <div className="flex gap-4 mt-4">
                {isEditing && (
                  <>
                    <button
                      type="button"
                      className="bg-gray-400 hover:bg-gray-500 text-white font-semibold rounded-full py-2 px-6 cursor-pointer"
                      onClick={handleCancelEdit}
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      className="bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-full py-2 px-6 cursor-pointer"
                      onClick={handleUpdateTrip}
                    >
                      Update
                    </button>
                  </>
                )}
                {!isEditing && (
                  <button
                    type="button"
                    className="bg-green-500 hover:bg-green-600 text-white font-semibold rounded-full py-2 px-6 cursor-pointer"
                    onClick={handleSubmitNewTrip}
                  >
                    Submit
                  </button>
                )}
              </div>
            </form>
          </div>
        )}
      </main>
      {/* Modal for delete confirmation */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-[#2d2116] p-8 rounded-xl shadow-lg min-w-[320px] relative">
            <h2 className="text-xl font-bold mb-4 text-white">Confirm Deletion</h2>
            <p className="mb-6 text-[#bfae9c]">Are you sure you want to delete this trip?</p>
            {deleteError && <div className="text-red-400 mb-4">{deleteError}</div>}
            <div className="flex justify-end gap-4">
              <button className="bg-gray-400 hover:bg-gray-500 text-white font-semibold rounded px-4 py-2 cursor-pointer" onClick={() => { setShowDeleteModal(false); setTripToDelete(null); setDeleteError(''); }}>Cancel</button>
              <button className="bg-red-500 hover:bg-red-600 text-white font-semibold rounded px-4 py-2 cursor-pointer" onClick={() => handleDeleteTrip(tripToDelete)}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 