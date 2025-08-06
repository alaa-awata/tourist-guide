import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './Login';
import Register from './Register';
import HomePage from './HomePage';
import AdminDashboard from './OfficeDashboard';
import SearchResults from './SearchResults';
import TripDetails from './components/TripDetails';
import AdminDashboardPage from './AdminDashboard';
import AboutUs from './AboutUs';
import Contact from './Contact';

function App() {
  const role = localStorage.getItem('user_role');
  if (role === "office") {
    return <AdminDashboard />;
  }
  if (role === "admin") {
    return <AdminDashboardPage />;
  }
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admindashboard" element={<AdminDashboardPage />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/trip/:id" element={<TripDetails />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
