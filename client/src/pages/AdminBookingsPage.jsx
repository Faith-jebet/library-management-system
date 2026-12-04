import React, { useEffect, useState } from 'react';

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
  const token = localStorage.getItem('token') || localStorage.getItem('accessToken');

  useEffect(() => {
    const fetchBookings = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${apiUrl}/bookings`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Failed to load bookings');
        setBookings(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      const res = await fetch(`${apiUrl}/bookings/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      const updated = await res.json();
      if (!res.ok) throw new Error(updated.message || 'Failed to update booking');
      setBookings((prev) => prev.map((b) => (b.id === id ? updated : b)));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="reading-list-page">
      <header className="reading-list-header">
        <div>
          <h1 className="reading-list-title">Manage Space Bookings</h1>
          <p className="reading-list-subtitle">View and manage patron study room reservations.</p>
        </div>
      </header>

      {error && <div className="auth-error-alert" role="alert">{error}</div>}
      {loading ? (
        <p>Loading bookings...</p>
      ) : bookings.length === 0 ? (
        <div className="state-message empty-state"><h3>No space bookings found</h3></div>
      ) : (
        <div className="reading-list-grid">
          {bookings.map((b) => (
            <div key={b.id} className="reading-list-card">
              <div className="reading-list-card-main">
                <span className="genre-tag">{b.status}</span>
                <h3 className="card-title">{b.space?.name || `Space #${b.spaceId}`}</h3>
                <p className="card-author">Patron: {b.user?.name} ({b.user?.email})</p>
                <span className="card-isbn">
                  {new Date(b.startTime).toLocaleString()} – {new Date(b.endTime).toLocaleTimeString()} | {b.purpose || 'General Study'}
                </span>
              </div>
              <div className="reading-list-card-side">
                <button
                  type="button"
                  className="remove-book-btn"
                  onClick={() => handleStatusChange(b.id, b.status === 'CONFIRMED' ? 'CANCELLED' : 'CONFIRMED')}
                >
                  {b.status === 'CONFIRMED' ? 'Cancel' : 'Restore'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
