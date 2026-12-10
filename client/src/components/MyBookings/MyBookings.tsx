// src/components/MyBookings/MyBookings.tsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDriveX } from '../../context/DriveXContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './MyBookings.css';

// Functional Component for User Bookings Page
function MyBookings() {
  useDocumentTitle('DriveX | My Bookings');

  const { currentUser, bookings, bookingError, deleteBooking } = useDriveX();
  const [cancelError, setCancelError] = useState('');

  const handleCancelBooking = async (bookingId?: string) => {
    if (!bookingId) return;
    setCancelError('');
    try {
      await deleteBooking(bookingId);
    } catch (error) {
      setCancelError(error instanceof Error ? error.message : 'Unable to cancel this booking.');
    }
  };

  if (!currentUser) {
    return (
      <section className="section my-bookings-section">
        <div className="container fade-in">
          <div className="my-bookings-empty">
            <h2 style={{ marginBottom: '0.75rem' }}>You are not logged in</h2>
            <p className="text-muted" style={{ marginBottom: '1.5rem' }}>
              Please log in to view your reservations.
            </p>
            <Link to="/login" className="btn btn-primary">
              Go to Log In
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section my-bookings-section">
      <div className="container">
        <div className="text-center fade-in" style={{ marginBottom: '2.5rem' }}>
          <h1 className="section-title">
            Your <span className="text-primary">Bookings</span>
          </h1>
          <p className="section-subtitle">View and manage your active vehicle reservations.</p>
        </div>

        {(bookingError || cancelError) && (
          <div className="my-bookings-empty" role="alert">
            {cancelError || bookingError}
          </div>
        )}

        {bookings.length === 0 ? (
          <div className="my-bookings-empty slide-up">
            <div style={{ fontSize: '3rem', color: 'var(--color-primary)', marginBottom: '1rem' }}>
              <i className="fa-solid fa-car-side"></i>
            </div>
            <h3 style={{ marginBottom: '0.5rem' }}>No bookings yet</h3>
            <p className="text-muted" style={{ marginBottom: '1.5rem' }}>
              Browse our fleet and reserve your next ride today.
            </p>
            <Link to="/cars" className="btn btn-primary">
              Browse Cars
            </Link>
          </div>
        ) : (
          <div className="my-bookings-list slide-up">
            {bookings.map((booking) => {
              const status = booking.status || 'Pending';
              return (
                <div key={booking.id} className="my-booking-card">
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                      <h3 style={{ fontSize: '1.25rem' }}>{booking.carName}</h3>
                      <span
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          padding: '0.2rem 0.65rem',
                          borderRadius: '9999px',
                          background:
                            status === 'Accepted'
                              ? 'rgba(16, 185, 129, 0.15)'
                              : status === 'Rejected'
                              ? 'rgba(239, 68, 68, 0.15)'
                              : status === 'Completed'
                              ? 'rgba(59, 130, 246, 0.15)'
                              : 'rgba(245, 158, 11, 0.15)',
                          color:
                            status === 'Accepted'
                              ? '#34d399'
                              : status === 'Rejected'
                              ? '#f87171'
                              : status === 'Completed'
                              ? '#60a5fa'
                              : '#fbbf24',
                        }}
                      >
                        {status}
                      </span>
                    </div>
                    <div className="my-booking-meta">
                      <span>
                        <i className="fa-solid fa-location-dot"></i>
                        {booking.pickupLocation}
                      </span>
                      <span>
                        <i className="fa-solid fa-calendar-days"></i>
                        {new Date(booking.pickupDate).toLocaleString()} – {new Date(booking.returnDate).toLocaleString()}
                      </span>
                      <span>
                        <i className="fa-solid fa-calendar-days"></i>
                        {booking.totalDays} Day(s)
                      </span>
                      <span>
                        <i className="fa-solid fa-user"></i>
                        {booking.firstName} {booking.lastName}
                      </span>
                    </div>
                  </div>

                  <div className="my-booking-right">
                    <div className="my-booking-total">
                      <div className="text-muted" style={{ fontSize: '0.8rem' }}>
                        Amount • Payment {booking.paymentStatus || 'PENDING'}
                      </div>
                      <div className="my-booking-price">${booking.finalTotal}</div>
                    </div>
                    {status === 'Pending' && new Date(booking.pickupDate) > new Date() && <button
                      type="button"
                      className="btn btn-outline"
                      style={{ borderColor: '#ef4444', color: '#ef4444', padding: '0.5rem 1rem' }}
                      onClick={() => handleCancelBooking(booking.id)}
                    >
                      Cancel
                    </button>}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default MyBookings;
