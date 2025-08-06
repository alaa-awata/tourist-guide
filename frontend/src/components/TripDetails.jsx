import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const TripDetails = () => {
  const { id } = useParams();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({ rating: 0, comment: '' });
  const [submitting, setSubmitting] = useState(false);

  const [showBooking, setShowBooking] = useState(false);
  const [bookingData, setBookingData] = useState({
    date: "",
    seats: 1,
    name: "",
    phone: "",
  });
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  useEffect(() => {
    const fetchTrip = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/trips/${id}`);
        setTrip(response.data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || "Error fetching trip");
        setLoading(false);
      }
    };

    fetchTrip();
  }, [id]);

  // Fetch reviews when trip is loaded
  useEffect(() => {
    if (!trip) return;

    const fetchReviews = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/reviews/trip/${trip._id}`);
        setReviews(res.data);
      } catch (error) {
        console.error('Error fetching reviews:', error);
      }
    };

    fetchReviews();
  }, [trip]);

  const handleSubmitReview = async () => {
    if (!newReview.rating || !newReview.comment) return;

    try {
      setSubmitting(true);
      await axios.post('http://localhost:5000/api/reviews', {
        tripId: trip._id,
        userId: 'PLACEHOLDER_USER_ID', // Replace with actual logged-in user ID
        rating: newReview.rating,
        comment: newReview.comment,
      });

      setNewReview({ rating: 0, comment: '' });

      const updated = await axios.get(`http://localhost:5000/api/reviews/trip/${trip._id}`);
      setReviews(updated.data);
    } catch (err) {
      console.error('Error submitting review:', err);
    } finally {
      setSubmitting(false);
    }
  };

  // Booking form submit handler (dummy, replace with your API if needed)
  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setBookingSubmitting(true);
    setTimeout(() => {
      setBookingSubmitting(false);
      setBookingSuccess(true);
      setTimeout(() => {
        setShowBooking(false);
        setBookingSuccess(false);
        setBookingData({ date: "", seats: 1, name: "", phone: "" });
      }, 1500);
    }, 1200);
  };

  if (loading) return <div style={{ padding: 20, color: "#fff" }}>Loading...</div>;
  if (error) return <div style={{ padding: 20, color: "red" }}>{error}</div>;
  if (!trip) return <div style={{ padding: 20, color: "#fff" }}>Trip not found</div>;

  return (
    <div style={{ background: '#23190f', color: '#fff', minHeight: '100vh', fontFamily: 'Inter, sans-serif', paddingBottom: 40 }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '32px 16px 0 16px' }}>
        <div style={{ color: '#ff9800', fontSize: 16, marginBottom: 8 }}>Trip ID: {trip._id}</div>
        <div style={{ color: '#b3a18c', fontSize: 14, marginBottom: 8 }}>{trip.category} / {trip.governorate} Tour</div>
        <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>{trip.title}</h1>

        <div style={{ display: 'flex', gap: 12, marginBottom: 40 }}>
          {trip.images && trip.images.length > 0 ? (
            trip.images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`${trip.title} image ${idx + 1}`}
                style={{ width: '33%', borderRadius: 12, objectFit: 'cover', height: 160 }}
              />
            ))
          ) : (
            <div style={{ color: '#b3a18c' }}>No images available</div>
          )}
        </div>

        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>About this tour</h2>
        <div style={{ color: '#e0d6c3', fontSize: 15, marginBottom: 24 }}>{trip.description}</div>

        <div style={{ marginBottom: 32 }}>
          <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>Tour Information</h3>
          <ul style={{ color: '#e0d6c3', fontSize: 15, listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: 8 }}>
              <span style={{ marginRight: 8, color: '#b3a18c' }}>📂</span>
              <strong>Category:</strong> {trip.category}
            </li>
            {trip.climate && (
              <li style={{ marginBottom: 8 }}>
                <span style={{ marginRight: 8, color: '#b3a18c' }}>🌤️</span>
                <strong>Climate:</strong> {trip.climate}
              </li>
            )}
            <li style={{ marginBottom: 8 }}>
              <span style={{ marginRight: 8, color: '#b3a18c' }}>🗺️</span>
              <strong>Governorate:</strong> {trip.governorate}
            </li>
          </ul>
        </div>

        <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>Pricing</h3>
        <div style={{ background: '#2d2114', borderRadius: 12, padding: 24, flex: 1, border: '1px solid #3a2c1a', maxWidth: 300 }}>
          <div style={{ color: '#b3a18c', fontSize: 14, marginBottom: 4 }}>Standard</div>
          <div style={{ fontSize: 28, fontWeight: 700, marginBottom: 4 }}>
            ${trip.price.toFixed(2)} <span style={{ fontSize: 15, fontWeight: 400 }}>per person</span>
          </div>
          <button
            style={{ background: '#4a3722', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 0', width: '100%', fontWeight: 600, marginBottom: 16, cursor: 'pointer' }}
            onClick={() => setShowBooking(true)}
          >
            Book Now!
          </button>
          <ul style={{ color: '#e0d6c3', fontSize: 15, listStyle: 'none', padding: 0, margin: 0 }}>
            <li style={{ marginBottom: 6 }}>Guided tour</li>
            <li style={{ marginBottom: 6 }}>Entrance fees</li>
            <li>Lunch</li>
          </ul>
        </div>
        <button
          style={{ background: '#ff9800', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 28px', fontWeight: 600, fontSize: 16, float: 'right', marginBottom: 40, cursor: 'pointer' }}
          onClick={() => setShowBooking(true)}
        >
          Book Now
        </button>
      </div>

      {/* Reviews Section */}
      <div style={{ marginTop: 48, maxWidth: 900, marginLeft: 'auto', marginRight: 'auto', padding: '0 16px' }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>Reviews</h2>
{Array.isArray(reviews) && reviews.length > 0 ? (
  reviews.map((review) => (
    <div key={review._id} style={{ background: '#2d2114', padding: 16, borderRadius: 8, marginBottom: 12 }}>
      <div style={{ color: '#ff9800', fontWeight: 600 }}>
        {'⭐'.repeat(review.rating)}
        <span style={{ color: '#b3a18c', fontWeight: 400, marginLeft: 8 }}>
          {new Date(review.createdAt).toLocaleDateString()}
        </span>
      </div>
      <div style={{ color: '#e0d6c3', marginTop: 6 }}>{review.comment}</div>
    </div>
  ))
) : (
  <p style={{ color: '#b3a18c' }}>No reviews yet. Be the first to leave one!</p>
)}


        {/* Add Review */}
        <div style={{ marginTop: 24 }}>
          <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>Leave a Review</h3>
          <div style={{ marginBottom: 12 }}>
            <label style={{ marginRight: 8, color: '#b3a18c' }}>Rating:</label>
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setNewReview({ ...newReview, rating: star })}
                style={{
                  background: 'none',
                  border: 'none',
                  color: star <= newReview.rating ? '#ff9800' : '#777',
                  fontSize: 20,
                  cursor: 'pointer',
                }}
              >
                ⭐
              </button>
            ))}
          </div>
          <textarea
            value={newReview.comment}
            onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
            placeholder="Write your review..."
            style={{
              width: '100%',
              height: 80,
              padding: 10,
              borderRadius: 8,
              background: '#2d2114',
              border: '1px solid #3a2c1a',
              color: '#fff',
              resize: 'none',
              marginBottom: 12,
            }}
          />
          <button
            onClick={handleSubmitReview}
            disabled={submitting}
            style={{
              background: '#4a3722',
              color: '#fff',
              border: 'none',
              borderRadius: 8,
              padding: '10px 24px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {submitting ? "Submitting..." : "Submit Review"}
          </button>
        </div>
      </div>

      {/* Booking Modal */}
      {showBooking && (
        <div style={{
          position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh",
          background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999
        }}>
          <div style={{
            background: "#2d2114", borderRadius: 16, padding: 32, minWidth: 320, maxWidth: 380, position: "relative", boxShadow: "0 8px 32px #000a"
          }}>
            <button
              onClick={() => setShowBooking(false)}
              style={{
                position: "absolute", top: 12, right: 16, background: "#ff9800", color: "#fff", border: "none",
                borderRadius: "50%", width: 32, height: 32, fontSize: 20, fontWeight: 700, cursor: "pointer"
              }}
              aria-label="Close"
            >&times;</button>
            <h2 style={{ color: "#ff9800", fontWeight: 700, fontSize: 22, marginBottom: 18 }}>Book This Trip</h2>
            {bookingSuccess ? (
              <div style={{ color: "#4caf50", fontWeight: 600, textAlign: "center", fontSize: 18, margin: "32px 0" }}>
                Booking Successful! 🎉
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit}>
                <div style={{ marginBottom: 14 }}>
                  <label style={{ color: "#b3a18c", fontWeight: 500 }}>Date:</label>
                  <input
                    type="date"
                    required
                    value={bookingData.date}
                    onChange={e => setBookingData({ ...bookingData, date: e.target.value })}
                    style={{
                      width: "100%", padding: 8, borderRadius: 6, border: "1px solid #3a2c1a", background: "#23190f", color: "#fff", marginTop: 4
                    }}
                  />
                </div>
                <div style={{ marginBottom: 14 }}>
                  <label style={{ color: "#b3a18c", fontWeight: 500 }}>Number of Seats:</label>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    required
                    value={bookingData.seats}
                    onChange={e => setBookingData({ ...bookingData, seats: e.target.value })}
                    style={{
                      width: "100%", padding: 8, borderRadius: 6, border: "1px solid #3a2c1a", background: "#23190f", color: "#fff", marginTop: 4
                    }}
                  />
                </div>
                <div style={{ marginBottom: 14 }}>
                  <label style={{ color: "#b3a18c", fontWeight: 500 }}>Your Name:</label>
                  <input
                    type="text"
                    required
                    value={bookingData.name}
                    onChange={e => setBookingData({ ...bookingData, name: e.target.value })}
                    style={{
                      width: "100%", padding: 8, borderRadius: 6, border: "1px solid #3a2c1a", background: "#23190f", color: "#fff", marginTop: 4
                    }}
                  />
                </div>
                <div style={{ marginBottom: 18 }}>
                  <label style={{ color: "#b3a18c", fontWeight: 500 }}>Phone Number:</label>
                  <input
                    type="tel"
                    required
                    value={bookingData.phone}
                    onChange={e => setBookingData({ ...bookingData, phone: e.target.value })}
                    style={{
                      width: "100%", padding: 8, borderRadius: 6, border: "1px solid #3a2c1a", background: "#23190f", color: "#fff", marginTop: 4
                    }}
                  />
                </div>
                <button
                  type="submit"
                  disabled={bookingSubmitting}
                  style={{
                    background: "#ff9800", color: "#fff", border: "none", borderRadius: 8, padding: "10px 0", width: "100%", fontWeight: 600, fontSize: 16, cursor: "pointer"
                  }}
                >
                  {bookingSubmitting ? "Booking..." : "Book Now"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TripDetails;
