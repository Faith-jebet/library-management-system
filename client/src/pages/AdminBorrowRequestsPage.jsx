import React, { useEffect, useState } from 'react';

const STATUSES = ['PENDING', 'APPROVED', 'RETURNED', 'OVERDUE', 'REJECTED'];

export default function AdminBorrowRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
  const token = localStorage.getItem('token') || localStorage.getItem('accessToken');

  const fetchRequests = async (statusFilter = filter) => {
    setLoading(true);
    setError(null);
    try {
      const qs = statusFilter ? `?status=${statusFilter}` : '';
      const res = await fetch(`${apiUrl}/borrow-requests${qs}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to load borrow requests');
      setRequests(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests(filter);
  }, [filter]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await fetch(`${apiUrl}/borrow-requests/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });
      const updated = await res.json();
      if (!res.ok) throw new Error(updated.message || 'Failed to update status');
      setRequests((prev) => prev.map((r) => (r.id === id ? updated : r)));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="reading-list-page">
      <header className="reading-list-header">
        <div>
          <h1 className="reading-list-title">Manage Borrow Requests</h1>
          <p className="reading-list-subtitle">Approve loans, mark returns, and track overdue fines.</p>
        </div>
        <select className="control-select" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">All Statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </header>

      {error && <div className="auth-error-alert" role="alert">{error}</div>}
      {loading ? (
        <p>Loading borrow requests...</p>
      ) : requests.length === 0 ? (
        <div className="state-message empty-state"><h3>No borrow requests found</h3></div>
      ) : (
        <div className="reading-list-grid">
          {requests.map((req) => (
            <div key={req.id} className="reading-list-card">
              <div className="reading-list-card-main">
                <span className="genre-tag">{req.status}</span>
                <h3 className="card-title">{req.book?.title || `Book #${req.bookId}`}</h3>
                <p className="card-author">Patron: {req.user?.name} ({req.user?.email})</p>
                <span className="card-isbn">
                  Due: {req.dueDate ? new Date(req.dueDate).toLocaleDateString() : 'N/A'} | Fine: ${Number(req.fineAmount || 0).toFixed(2)}
                </span>
              </div>
              <div className="reading-list-card-side">
                <select
                  className="control-select"
                  value={req.status}
                  onChange={(e) => handleStatusChange(req.id, e.target.value)}
                  aria-label={`Update status for request ${req.id}`}
                >
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
