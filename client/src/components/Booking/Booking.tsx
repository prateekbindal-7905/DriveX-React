// src/components/Booking/Booking.tsx
import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { carService, Car, CAR_FALLBACK_IMAGE } from '../../services/carService';
import { BookingData, FIXED_SECURITY_DEPOSIT } from '../../services/bookingService';
import { useDriveX } from '../../context/DriveXContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './Booking.css';

// Functional Component for Booking Page
function Booking() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // Global State via useContext + useReducer (bookings, addBooking, deleteBooking)
  const { currentUser, bookings: recentBookings, addBooking, deleteBooking } = useDriveX();

  // Custom Hook: Set browser document title
  useDocumentTitle('DriveX | Complete Booking');

  const carIdParam = searchParams.get('id');
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);

  // Controlled Form Inputs using useState
  const [pickupLocation, setPickupLocation] = useState<string>('');
  const [pickupDate, setPickupDate] = useState<string>('');
  const [returnDate, setReturnDate] = useState<string>('');
  const [firstName, setFirstName] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [agreedToTerms, setAgreedToTerms] = useState<boolean>(false);

  // State: Validation error message
  const [validationError, setValidationError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // State: Confirmation modal visibility
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // Minimum date for pickup picker (today)
  const todayDate = new Date().toISOString().split('T')[0];

  // useEffect: Load the selected car details whenever carIdParam changes
  useEffect(() => {
    if (carIdParam) {
      carService.getCarById(carIdParam)
        .then(setSelectedCar)
        .catch((error: Error) => setValidationError(error.message));
    } else {
      // Default to first vehicle if none provided
      carService.getCarById(1)
        .then(setSelectedCar)
        .catch((error: Error) => setValidationError(error.message));
    }
  }, [carIdParam]);

  // Price and duration calculation using simple function
  const calculateBookingCosts = () => {
    if (!selectedCar || !pickupDate || !returnDate) {
      return { days: 0, rentalCost: 0, deposit: FIXED_SECURITY_DEPOSIT, total: 0 };
    }

    const start = new Date(pickupDate);
    const end = new Date(returnDate);

    if (start > end) {
      return { days: 0, rentalCost: 0, deposit: FIXED_SECURITY_DEPOSIT, total: 0 };
    }

    const diffInMilliseconds = Math.abs(end.getTime() - start.getTime());
    let days = Math.ceil(diffInMilliseconds / (1000 * 60 * 60 * 24));
    if (days === 0) {
      days = 1;
    }

    const rentalCost = days * selectedCar.pricePerDay;
    const total = rentalCost + FIXED_SECURITY_DEPOSIT;

    return { days, rentalCost, deposit: FIXED_SECURITY_DEPOSIT, total };
  };

  const { days, rentalCost, deposit, total } = calculateBookingCosts();

  // Event Handler: Change Pickup Date
  const handlePickupDateChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setPickupDate(value);
    if (returnDate && value > returnDate) {
      setReturnDate('');
    }
  };

  // Event Handler: Form Submission with Validation
  const handleFormSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setValidationError('');

    // Basic Form Validation using simple if/else
    if (!selectedCar) {
      setValidationError('Please select a car first.');
      return;
    }

    if (pickupLocation === '') {
      setValidationError('Please select a pickup location.');
      return;
    }

    if (!pickupDate || !returnDate) {
      setValidationError('Please specify both pickup and return dates.');
      return;
    }

    if (new Date(pickupDate) >= new Date(returnDate)) {
      setValidationError('Return date must be after pickup date.');
      return;
    }

    if (!firstName.trim() || !lastName.trim()) {
      setValidationError('Please enter your full first and last name.');
      return;
    }

    if (!email.includes('@')) {
      setValidationError('Please enter a valid email address.');
      return;
    }

    if (!phone.trim()) {
      setValidationError('Please enter your contact phone number.');
      return;
    }

    if (!agreedToTerms) {
      setValidationError('You must agree to the Terms & Conditions.');
      return;
    }

    // Create new booking record and dispatch to Global State (useContext + useReducer)
    const newBookingRecord: BookingData = {
      carId: selectedCar.id,
      carName: selectedCar.name,
      carCategory: selectedCar.type,
      registration: selectedCar.registration,
      pickupLocation,
      pickupDate,
      returnDate,
      firstName,
      lastName,
      email,
      phone,
      totalDays: days,
      totalPrice: rentalCost,
      securityDeposit: deposit,
      finalTotal: total,
      status: 'Pending',
      userId: currentUser?.id,
    };

    setIsSubmitting(true);
    try {
      await addBooking(newBookingRecord);
      setIsModalOpen(true);
    } catch (error) {
      setValidationError(error instanceof Error ? error.message : 'Unable to save this booking.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Event Handler: Delete / Cancel a booking via Global Context
  const handleDeleteBooking = async (bookingId?: string) => {
    if (!bookingId) return;
    try {
      await deleteBooking(bookingId);
    } catch (error) {
      setValidationError(error instanceof Error ? error.message : 'Unable to cancel this booking.');
    }
  };

  // Close modal and navigate using useNavigate
  const handleCloseModal = () => {
    setIsModalOpen(false);
    navigate('/');
  };

  return (
    <div className="booking-page">
      <section className="section booking-section">
        <div className="container">
          <h1 className="section-title text-center slide-up">
            Complete Your <span className="text-primary">Booking</span>
          </h1>

          <div className="booking-grid">
            {/* Left: Controlled Booking Form */}
            <div className="slide-in-right">
              <form className="booking-form-card" onSubmit={handleFormSubmit} id="bookingForm">
                <h3 className="booking-section-title">Booking Details</h3>

                {/* Validation Error Banner */}
                {validationError && (
                  <div style={{ background: 'rgba(239, 68, 68, 0.15)', border: '1px solid #ef4444', color: '#fca5a5', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }}>
                    <i className="fa-solid fa-circle-exclamation" style={{ marginRight: '6px' }}></i>
                    {validationError}
                  </div>
                )}

                {/* Pickup Location Select */}
                <div className="form-group">
                  <label className="form-label" htmlFor="pickupLocation">Pickup Location</label>
                  <select 
                    id="pickupLocation"
                    className="form-control" 
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                  >
                    <option value="">Select Location</option>
                    <option value="airport">City Airport</option>
                    <option value="downtown">Downtown Office</option>
                    <option value="station">Central Train Station</option>
                  </select>
                </div>

                {/* Pickup & Return Dates */}
                <div className="grid grid-cols-2 gap-md">
                  <div className="form-group">
                    <label className="form-label" htmlFor="pickupDate">Pickup Date &amp; Time</label>
                    <input 
                      type="datetime-local" 
                      id="pickupDate" 
                      className="form-control" 
                      min={todayDate}
                      value={pickupDate}
                      onChange={handlePickupDateChange}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="returnDate">Return Date &amp; Time</label>
                    <input 
                      type="datetime-local" 
                      id="returnDate" 
                      className="form-control" 
                      min={pickupDate || todayDate}
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                    />
                  </div>
                </div>

                <h3 className="booking-section-title" style={{ marginTop: '2rem' }}>Personal Information</h3>

                {/* First and Last Name */}
                <div className="grid grid-cols-2 gap-md">
                  <div className="form-group">
                    <label className="form-label">First Name</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      placeholder="John" 
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Last Name</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      placeholder="Doe" 
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                    />
                  </div>
                </div>

                {/* Email Address */}
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input 
                    type="email" 
                    className="form-control" 
                    placeholder="john@example.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                {/* Phone Number */}
                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input 
                    type="tel" 
                    className="form-control" 
                    placeholder="+1 (234) 567-8900" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>

                {/* Terms and Conditions Checkbox */}
                <div className="form-group" style={{ marginTop: '2rem' }}>
                  <label style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', cursor: 'pointer' }}>
                    <input 
                      type="checkbox" 
                      style={{ marginTop: '4px' }}
                      checked={agreedToTerms}
                      onChange={(e) => setAgreedToTerms(e.target.checked)}
                    />
                    <span className="text-muted" style={{ fontSize: '0.875rem' }}>
                      I agree to the <a href="#terms" className="text-primary">Terms &amp; Conditions</a> and understand that I must provide a valid Driving License and Government ID at pickup.
                    </span>
                  </label>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  style={{ width: '100%', marginTop: '1rem', padding: '1rem', fontSize: '1.125rem' }}
                  disabled={isSubmitting}
                >
                    {isSubmitting ? 'Submitting...' : 'Confirm Booking'}
                </button>
              </form>
            </div>

            {/* Right: Order Summary & Cost Breakdown */}
            <div className="slide-up delay-200">
              <div className="summary-card">
                <h3 style={{ marginBottom: '1.5rem' }}>Order Summary</h3>

                {/* Car summary box */}
                <div id="carSummary" className="summary-car-box">
                  {selectedCar ? (
                    <>
                      <img 
                        src={selectedCar.image || CAR_FALLBACK_IMAGE} 
                        alt={`${selectedCar.brand} ${selectedCar.name}`} 
                        className="summary-car-thumb"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = CAR_FALLBACK_IMAGE;
                        }}
                      />
                      <div>
                        <h4>{selectedCar.name}</h4>
                        <div className="text-muted" style={{ fontSize: '0.875rem' }}>
                          ${selectedCar.pricePerDay} / day
                        </div>
                      </div>
                    </>
                  ) : (
                    <p className="text-muted">Please select a car from the <Link to="/cars" className="text-primary">Cars Page</Link>.</p>
                  )}
                </div>

                <div className="summary-row">
                  <span className="text-muted">Duration</span>
                  <span id="totalDays" style={{ fontWeight: 600 }}>
                    {days > 0 ? `${days} Day(s)` : '-'}
                  </span>
                </div>

                <div className="summary-row">
                  <span className="text-muted">Rental Cost</span>
                  <span id="totalPrice" style={{ fontWeight: 600 }}>
                    {rentalCost > 0 ? `$${rentalCost}` : '-'}
                  </span>
                </div>

                <div className="summary-row divider">
                  <span className="text-muted">Security Deposit (Refundable)</span>
                  <span id="securityDeposit" style={{ fontWeight: 600 }}>
                    ${deposit}
                  </span>
                </div>

                <div className="summary-total">
                  <span>Total Due Today</span>
                  <span id="finalTotal">
                    {total > 0 ? `$${total}` : '-'}
                  </span>
                </div>

                <div className="booking-notice">
                  <h4 style={{ color: 'var(--color-accent)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <i className="fa-solid fa-triangle-exclamation"></i> Important Notice
                  </h4>
                  <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                    The security deposit of $500 will be held on your credit card and refunded within 3-5 business days after returning the vehicle without damages.
                  </p>
                </div>
              </div>

              {/* Recent Bookings from Global State (useContext + useReducer) */}
              {recentBookings.length > 0 && (
                <div style={{ marginTop: '2rem', background: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: 'var(--glass-border)' }}>
                  <h4 style={{ marginBottom: '1rem', color: 'var(--color-text)' }}>
                    <i className="fa-solid fa-clock-rotate-left text-primary"></i> Your Recent Bookings ({recentBookings.length})
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {recentBookings.map((b) => (
                      <div key={b.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--color-bg)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{b.carName}</div>
                          <div className="text-muted" style={{ fontSize: '0.8rem' }}>{b.pickupLocation} • {b.totalDays} day(s) • ${b.finalTotal}</div>
                        </div>
                        <button 
                          type="button"
                          onClick={() => handleDeleteBooking(b.id)}
                          style={{ background: 'transparent', border: '1px solid #ef4444', color: '#ef4444', padding: '0.35rem 0.75rem', borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontSize: '0.8rem' }}
                          title="Delete / Cancel this reservation"
                        >
                          Cancel
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Confirmation Modal */}
      {isModalOpen && (
        <div id="bookingModal" className="modal show">
          <div className="modal-content">
            <span className="close-modal" id="closeModal" onClick={handleCloseModal}>&times;</span>
            <div style={{ fontSize: '4rem', color: '#10b981', marginBottom: '1rem' }}>
              <i className="fa-solid fa-circle-check"></i>
            </div>
            <h2 style={{ marginBottom: '1rem' }}>Booking Request Received</h2>
            <p className="text-muted" style={{ marginBottom: '2rem' }}>
              Your booking is pending review. Payment has not been processed; please bring your valid ID and Driving License to the pickup location.
            </p>
            <button className="btn btn-primary" onClick={handleCloseModal}>
              Return to Home
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Booking;
