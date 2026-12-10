// src/components/AdminDashboard/AdminDashboard.tsx
import React, { useCallback, useState, useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useDriveX } from '../../context/DriveXContext';
import { authService } from '../../services/authService';
import { userService } from '../../services/userService';
import { BookingData, BookingStatus } from '../../services/bookingService';
import { Car, CarAvailability, CAR_FALLBACK_IMAGE } from '../../services/carService';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import BrandLogo from '../BrandLogo/BrandLogo';
import './AdminDashboard.css';

type AdminTab = 'dashboard' | 'bookings' | 'fleet';

// Helper function to format datetime-local strings into clean readable dates
function formatDateLabel(dateStr: string): string {
  if (!dateStr) return 'N/A';
  const parsed = new Date(dateStr);
  if (isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

// Protected Wrapper: Checks admin session before rendering any dashboard data
function AdminDashboard() {
  if (!authService.isAdminAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  return <AdminDashboardContent />;
}

function AdminDashboardContent() {
  useDocumentTitle('DriveX | Admin Dashboard');
  const navigate = useNavigate();

  // Extra safety guard on mount
  useEffect(() => {
    if (!authService.isAdminAuthenticated()) {
      navigate('/login', { replace: true });
    }
  }, [navigate]);

  const handleAdminLogout = () => {
    authService.adminLogout();
    navigate('/login', { replace: true });
  };

  // Global State via useContext + useReducer
  const {
    bookings,
    cars,
    errorMessage,
    updateBookingStatus,
    deleteBooking,
    resetDemoBookings,
    addCar,
    updateCarAvailability,
  } = useDriveX();

  // Sidebar & Active Tab State
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);
  const [registeredUsersCount, setRegisteredUsersCount] = useState<number | null>(null);
  const [registeredUsersError, setRegisteredUsersError] = useState<string>('');

  // Booking Search & Status Filter State
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [bookingSearch, setBookingSearch] = useState<string>('');

  // Fleet Add-Car Form State
  const [showAddCarForm, setShowAddCarForm] = useState<boolean>(false);
  const [carName, setCarName] = useState<string>('');
  const [carBrand, setCarBrand] = useState<string>('');
  const [carType, setCarType] = useState<string>('Luxury');
  const [carReg, setCarReg] = useState<string>('');
  const [carFuel, setCarFuel] = useState<string>('Petrol');
  const [carTransmission, setCarTransmission] = useState<string>('Automatic');
  const [carSeats, setCarSeats] = useState<string>('5');
  const [carPriceHour, setCarPriceHour] = useState<string>('20');
  const [carPriceDay, setCarPriceDay] = useState<string>('160');
  const [carImage, setCarImage] = useState<string>('');
  const [carFeatures, setCarFeatures] = useState<string>('Bluetooth, Backup Camera, Cruise Control');
  const [fleetFormError, setFleetFormError] = useState<string>('');
  const [fleetFormSuccess, setFleetFormSuccess] = useState<string>('');

  const refreshRegisteredUsersCount = useCallback(async () => {
    try {
      const count = await userService.getRegisteredUserCount();
      setRegisteredUsersCount(count);
      setRegisteredUsersError('');
    } catch (error) {
      setRegisteredUsersError(error instanceof Error ? error.message : 'Unable to load registered users.');
    }
  }, []);

  useEffect(() => {
    void refreshRegisteredUsersCount();
    const intervalId = window.setInterval(() => {
      void refreshRegisteredUsersCount();
    }, 15000);
    return () => window.clearInterval(intervalId);
  }, [refreshRegisteredUsersCount]);

  // ---------------- KPI CALCULATIONS ----------------
  const totalBookingsCount = bookings.length;

  let pendingCount = 0;
  let activeAcceptedCount = 0;
  let totalRevenue = 0;

  for (let i = 0; i < bookings.length; i++) {
    const b = bookings[i];
    const currentStatus = b.status || 'Pending';

    if (currentStatus === 'Pending') {
      pendingCount++;
    } else if (currentStatus === 'Accepted') {
      activeAcceptedCount++;
      totalRevenue += b.totalPrice;
    } else if (currentStatus === 'Completed') {
      totalRevenue += b.totalPrice;
    }
  }

  let availableCarsCount = 0;
  let bookedCarsCount = 0;
  let maintenanceCarsCount = 0;

  for (let i = 0; i < cars.length; i++) {
    if (cars[i].availability === 'Available') {
      availableCarsCount++;
    } else if (cars[i].availability === 'Booked') {
      bookedCarsCount++;
    } else if (cars[i].availability === 'Maintenance') {
      maintenanceCarsCount++;
    }
  }

  // ---------------- BOOKING FILTERING & SEARCH ----------------
  const filteredBookings = bookings.filter((booking) => {
    const bookingStatus = booking.status || 'Pending';

    // Filter by status
    if (statusFilter !== 'All' && bookingStatus !== statusFilter) {
      return false;
    }

    // Filter by search text (Customer name, Booking ID, or Car name)
    if (bookingSearch.trim() !== '') {
      const query = bookingSearch.toLowerCase();
      const fullName = `${booking.firstName} ${booking.lastName}`.toLowerCase();
      const bookingId = (booking.id || '').toLowerCase();
      const carModel = booking.carName.toLowerCase();

      const matchesQuery =
        fullName.includes(query) || bookingId.includes(query) || carModel.includes(query);

      if (!matchesQuery) {
        return false;
      }
    }

    return true;
  });

  // Helper to look up car metadata (category & registration) if not stored on booking
  const getCarMeta = (booking: BookingData) => {
    const matchedCar = cars.find((c) => c.id === booking.carId);
    return {
      category: booking.carCategory || (matchedCar ? matchedCar.type : 'Vehicle'),
      registration: booking.registration || (matchedCar ? matchedCar.registration : `DX-${booking.carId}`),
    };
  };

  // ---------------- EVENT HANDLERS ----------------
  const handleSelectTab = (tab: AdminTab) => {
    setActiveTab(tab);
    setIsMobileSidebarOpen(false);
  };

  const handleRefreshData = () => {
    void resetDemoBookings();
    void refreshRegisteredUsersCount();
  };

  const handleAcceptBooking = (booking: BookingData) => {
    if (!booking.id) return;
    updateBookingStatus(booking.id, 'Accepted');
    // Sync vehicle status to Booked when rental is accepted
    updateCarAvailability(booking.carId, 'Booked');
  };

  const handleRejectBooking = (booking: BookingData) => {
    if (!booking.id) return;
    updateBookingStatus(booking.id, 'Rejected');
  };

  const handleCompleteBooking = (booking: BookingData) => {
    if (!booking.id) return;
    updateBookingStatus(booking.id, 'Completed');
    // Free vehicle back to Available once completed
    updateCarAvailability(booking.carId, 'Available');
  };

  const handleDeleteBooking = (bookingId?: string) => {
    if (!bookingId) return;
    deleteBooking(bookingId);
  };

  const handleToggleAvailability = (carId: number, status: CarAvailability) => {
    updateCarAvailability(carId, status);
  };

  const handleAddCarSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setFleetFormError('');
    setFleetFormSuccess('');

    if (carName.trim() === '' || carBrand.trim() === '') {
      setFleetFormError('Please enter both the car model name and brand.');
      return;
    }

    if (carReg.trim() === '') {
      setFleetFormError('Please enter a vehicle registration number.');
      return;
    }

    const parsedSeats = Number(carSeats);
    const parsedHour = Number(carPriceHour);
    const parsedDay = Number(carPriceDay);

    if (isNaN(parsedSeats) || parsedSeats < 1) {
      setFleetFormError('Seats must be at least 1.');
      return;
    }

    if (isNaN(parsedHour) || parsedHour <= 0 || isNaN(parsedDay) || parsedDay <= 0) {
      setFleetFormError('Hourly and daily prices must be greater than 0.');
      return;
    }

    const defaultCarImg = CAR_FALLBACK_IMAGE;

    const featuresList = carFeatures
      .split(',')
      .map((item) => item.trim())
      .filter((item) => item !== '');

    const newCar: Omit<Car, 'id'> = {
      name: carName.trim(),
      brand: carBrand.trim(),
      type: carType,
      registration: carReg.trim().toUpperCase(),
      availability: 'Available',
      fuel: carFuel,
      transmission: carTransmission,
      seats: parsedSeats,
      pricePerHour: parsedHour,
      pricePerDay: parsedDay,
      image: carImage.trim() !== '' ? carImage.trim() : defaultCarImg,
      features: featuresList.length > 0 ? featuresList : ['Air Conditioning', 'Bluetooth'],
    };

    try {
      await addCar(newCar);
      setCarName('');
      setCarBrand('');
      setCarReg('');
      setCarImage('');
      setFleetFormSuccess(`"${newCar.name}" has been added to the DriveX fleet!`);
      setShowAddCarForm(false);
    } catch (error) {
      setFleetFormError(error instanceof Error ? error.message : 'Unable to add this vehicle.');
    }
  };

  // Render helper for Status Badge CSS class
  const getStatusClass = (status?: BookingStatus): string => {
    if (status === 'Accepted') return 'accepted';
    if (status === 'Rejected') return 'rejected';
    if (status === 'Completed') return 'completed';
    return 'pending';
  };

  return (
    <div className="admin-layout">
      {/* Mobile Sidebar Backdrop */}
      <div
        className={`admin-sidebar-overlay ${isMobileSidebarOpen ? 'open' : ''}`}
        onClick={() => setIsMobileSidebarOpen(false)}
      ></div>

      {/* Left Sidebar Navigation */}
      <aside className={`admin-sidebar ${isMobileSidebarOpen ? 'open' : ''}`}>
        <div className="admin-sidebar-header">
          <div className="admin-brand">
            <BrandLogo size="sm" />
            <span className="admin-role-badge">Admin</span>
          </div>
          <button
            type="button"
            className="admin-sidebar-close"
            onClick={() => setIsMobileSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <i className="fa-solid fa-times"></i>
          </button>
        </div>

        <nav className="admin-nav">
          <button
            type="button"
            className={`admin-nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => handleSelectTab('dashboard')}
          >
            <i className="fa-solid fa-chart-line"></i>
            <span>Dashboard</span>
          </button>

          <button
            type="button"
            className={`admin-nav-btn ${activeTab === 'bookings' ? 'active' : ''}`}
            onClick={() => handleSelectTab('bookings')}
          >
            <i className="fa-solid fa-calendar-check"></i>
            <span>Bookings</span>
            {pendingCount > 0 && <span className="admin-nav-badge">{pendingCount}</span>}
          </button>

          <button
            type="button"
            className={`admin-nav-btn ${activeTab === 'fleet' ? 'active' : ''}`}
            onClick={() => handleSelectTab('fleet')}
          >
            <i className="fa-solid fa-car"></i>
            <span>Fleet</span>
          </button>
        </nav>

        <div className="admin-sidebar-footer">
          <a href="http://localhost:5173" className="admin-back-link">
            <i className="fa-solid fa-arrow-left"></i>
            <span>Back to User Site</span>
          </a>
          <button
            type="button"
            className="admin-logout-btn"
            onClick={handleAdminLogout}
          >
            <i className="fa-solid fa-right-from-bracket"></i>
            <span>Log Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="admin-main">
        {/* Top Bar */}
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              type="button"
              className="admin-mobile-toggle"
              onClick={() => setIsMobileSidebarOpen(true)}
              aria-label="Open admin menu"
            >
              <i className="fa-solid fa-bars"></i>
            </button>

            <div className="admin-page-heading">
              {activeTab === 'dashboard' && (
                <>
                  <h1>Admin Dashboard</h1>
                  <p>Overview of DriveX bookings, revenue, and live fleet availability.</p>
                </>
              )}
              {activeTab === 'bookings' && (
                <>
                  <h1>Booking Management</h1>
                  <p>Review customer requests, approve or reject bookings, and track rentals.</p>
                </>
              )}
              {activeTab === 'fleet' && (
                <>
                  <h1>Fleet Management</h1>
                  <p>Manage vehicle availability statuses and add new cars to DriveX.</p>
                </>
              )}
            </div>
          </div>

          <div className="admin-topbar-actions">
            <button
              type="button"
              className="admin-reset-btn"
              onClick={handleRefreshData}
              title="Reload bookings, fleet, and registered user count from the server"
            >
              <i className="fa-solid fa-rotate-left"></i>
              <span>Refresh Data</span>
            </button>
            <button
              type="button"
              className="admin-topbar-logout"
              onClick={handleAdminLogout}
            >
              <i className="fa-solid fa-right-from-bracket"></i>
              <span>Logout</span>
            </button>
          </div>
        </header>

        {/* Dashboard Body */}
        <div className="admin-content">
          {errorMessage && (
            <div className="fleet-form-error" role="alert">
              {errorMessage}
            </div>
          )}
          {/* 1. OVERVIEW & KPI SUMMARY CARDS (shown on Dashboard & Bookings tabs) */}
          {(activeTab === 'dashboard' || activeTab === 'bookings') && (
            <section className="kpi-grid fade-in" aria-label="Key Performance Indicators">
              {/* Total Bookings */}
              <div className="kpi-card">
                <div className="kpi-card-top">
                  <span className="kpi-label">Total Bookings</span>
                  <div className="kpi-icon blue">
                    <i className="fa-solid fa-receipt"></i>
                  </div>
                </div>
                <div className="kpi-value">{totalBookingsCount}</div>
                <div className="kpi-subtext">All reservations recorded</div>
              </div>

              {/* Pending Requests */}
              <div className="kpi-card">
                <div className="kpi-card-top">
                  <span className="kpi-label">Pending Requests</span>
                  <div className="kpi-icon amber">
                    <i className="fa-solid fa-clock"></i>
                  </div>
                </div>
                <div className="kpi-value">{pendingCount}</div>
                <div className="kpi-subtext">Awaiting admin approval</div>
              </div>

              {/* Active / Approved Rentals */}
              <div className="kpi-card">
                <div className="kpi-card-top">
                  <span className="kpi-label">Active / Approved</span>
                  <div className="kpi-icon green">
                    <i className="fa-solid fa-circle-check"></i>
                  </div>
                </div>
                <div className="kpi-value">{activeAcceptedCount}</div>
                <div className="kpi-subtext">Currently accepted rentals</div>
              </div>

              {/* Total Revenue */}
              <div className="kpi-card">
                <div className="kpi-card-top">
                  <span className="kpi-label">Total Revenue</span>
                  <div className="kpi-icon purple">
                    <i className="fa-solid fa-dollar-sign"></i>
                  </div>
                </div>
                <div className="kpi-value">${totalRevenue.toLocaleString()}</div>
                <div className="kpi-subtext">Accepted &amp; completed rentals</div>
              </div>

              {/* Fleet Availability */}
              <div className="kpi-card">
                <div className="kpi-card-top">
                  <span className="kpi-label">Fleet Availability</span>
                  <div className="kpi-icon cyan">
                    <i className="fa-solid fa-car-side"></i>
                  </div>
                </div>
                <div className="kpi-value">
                  {availableCarsCount} / {cars.length}
                </div>
                <div className="kpi-subtext">
                  {bookedCarsCount} Booked • {maintenanceCarsCount} Maintenance
                </div>
              </div>

              {/* Registered Customer Accounts */}
              <div className="kpi-card">
                <div className="kpi-card-top">
                  <span className="kpi-label">Total Registered Users</span>
                  <div className="kpi-icon blue">
                    <i className="fa-solid fa-users"></i>
                  </div>
                </div>
                <div className="kpi-value" aria-live="polite">
                  {registeredUsersCount === null ? '—' : registeredUsersCount.toLocaleString()}
                </div>
                <div className={`kpi-subtext${registeredUsersError ? ' error' : ''}`} role={registeredUsersError ? 'alert' : undefined}>
                  {registeredUsersError || 'Customer accounts in database • Refreshes every 15 seconds'}
                </div>
              </div>
            </section>
          )}

          {/* 2. BOOKING MANAGEMENT TABLE (shown on Dashboard & Bookings tabs) */}
          {(activeTab === 'dashboard' || activeTab === 'bookings') && (
            <section className="admin-panel-card slide-up">
              <div className="panel-header">
                <h2 className="panel-title">
                  <i className="fa-solid fa-list-check"></i>
                  <span>Booking Management</span>
                </h2>
                <span className="text-muted" style={{ fontSize: '0.85rem' }}>
                  Showing {filteredBookings.length} of {bookings.length} bookings
                </span>
              </div>

              {/* Filters & Search Toolbar */}
              <div className="booking-toolbar">
                <div className="status-filter-pills">
                  {['All', 'Pending', 'Accepted', 'Rejected', 'Completed'].map((status) => (
                    <button
                      key={status}
                      type="button"
                      className={`filter-pill-btn ${statusFilter === status ? 'active' : ''}`}
                      onClick={() => setStatusFilter(status)}
                    >
                      {status}
                    </button>
                  ))}
                </div>

                <div className="admin-search-box">
                  <i className="fa-solid fa-magnifying-glass"></i>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search customer, ID, or car..."
                    value={bookingSearch}
                    onChange={(e) => setBookingSearch(e.target.value)}
                  />
                </div>
              </div>

              {/* Bookings Table */}
              <div className="admin-table-wrapper">
                {filteredBookings.length === 0 ? (
                  <div className="empty-table-state">
                    <i className="fa-solid fa-folder-open" style={{ fontSize: '2.25rem', marginBottom: '0.75rem' }}></i>
                    <p>No bookings match your current filter or search.</p>
                  </div>
                ) : (
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Booking ID</th>
                        <th>Customer &amp; Contact</th>
                        <th>Car Model &amp; Reg</th>
                        <th>Pickup &amp; Return</th>
                        <th>Total Price</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredBookings.map((booking) => {
                        const status = booking.status || 'Pending';
                        const carMeta = getCarMeta(booking);

                        return (
                          <tr key={booking.id}>
                            <td className="booking-id-cell">{booking.id}</td>

                            <td>
                              <div className="cell-primary">
                                {booking.firstName} {booking.lastName}
                              </div>
                              <div className="cell-secondary">{booking.phone}</div>
                              <div className="cell-secondary">{booking.email}</div>
                            </td>

                            <td>
                              <div className="cell-primary">{booking.carName}</div>
                              <div className="cell-secondary">
                                <span className="car-category-tag">{carMeta.category}</span>
                                <span>{carMeta.registration}</span>
                              </div>
                            </td>

                            <td>
                              <div className="cell-primary">
                                {formatDateLabel(booking.pickupDate)} → {formatDateLabel(booking.returnDate)}
                              </div>
                              <div className="cell-secondary">
                                {booking.totalDays} Day(s) • {booking.pickupLocation}
                              </div>
                            </td>

                            <td>
                              <div className="cell-primary">${booking.totalPrice}</div>
                              <div className="cell-secondary">
                                +${booking.securityDeposit} deposit
                              </div>
                            </td>

                            <td>
                              <span className={`status-badge ${getStatusClass(status)}`}>
                                {status}
                              </span>
                            </td>

                            <td>
                              <div className="action-btn-group">
                                {status === 'Pending' && (
                                  <>
                                    <button
                                      type="button"
                                      className="btn-action btn-accept"
                                      onClick={() => handleAcceptBooking(booking)}
                                    >
                                      <i className="fa-solid fa-check"></i> Accept
                                    </button>
                                    <button
                                      type="button"
                                      className="btn-action btn-reject"
                                      onClick={() => handleRejectBooking(booking)}
                                    >
                                      <i className="fa-solid fa-xmark"></i> Reject
                                    </button>
                                  </>
                                )}

                                {status === 'Accepted' && (
                                  <button
                                    type="button"
                                    className="btn-action btn-complete"
                                    onClick={() => handleCompleteBooking(booking)}
                                  >
                                    <i className="fa-solid fa-flag-checkered"></i> Complete
                                  </button>
                                )}

                                <button
                                  type="button"
                                  className="btn-action btn-delete-row"
                                  onClick={() => handleDeleteBooking(booking.id)}
                                  title="Delete booking record"
                                >
                                  <i className="fa-solid fa-trash"></i>
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>
            </section>
          )}

          {/* 3. FLEET & QUICK MANAGEMENT SECTION (shown on Dashboard & Fleet tabs) */}
          {(activeTab === 'dashboard' || activeTab === 'fleet') && (
            <section className="admin-panel-card slide-up">
              <div className="panel-header">
                <h2 className="panel-title">
                  <i className="fa-solid fa-car"></i>
                  <span>Fleet &amp; Quick Management ({cars.length} Vehicles)</span>
                </h2>

                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ padding: '0.55rem 1.2rem', fontSize: '0.9rem' }}
                  onClick={() => {
                    setShowAddCarForm(!showAddCarForm);
                    setFleetFormError('');
                    setFleetFormSuccess('');
                  }}
                >
                  <i className={`fa-solid ${showAddCarForm ? 'fa-minus' : 'fa-plus'}`}></i>
                  <span>{showAddCarForm ? 'Close Form' : 'Add New Car'}</span>
                </button>
              </div>

              {fleetFormSuccess && (
                <div className="admin-feedback-banner success">
                  <i className="fa-solid fa-circle-check" style={{ marginRight: '6px' }}></i>
                  {fleetFormSuccess}
                </div>
              )}

              {/* Add New Car Form */}
              {showAddCarForm && (
                <form className="add-car-form" onSubmit={handleAddCarSubmit}>
                  <h3 style={{ marginBottom: '1rem', fontSize: '1.05rem' }}>
                    Add Vehicle to Fleet
                  </h3>

                  {fleetFormError && (
                    <div className="admin-feedback-banner error">
                      <i className="fa-solid fa-circle-exclamation" style={{ marginRight: '6px' }}></i>
                      {fleetFormError}
                    </div>
                  )}

                  <div className="add-car-grid">
                    <div className="form-group">
                      <label className="form-label" htmlFor="newCarName">Car Model Name</label>
                      <input
                        type="text"
                        id="newCarName"
                        className="form-control"
                        placeholder="e.g. Ford Mustang GT"
                        value={carName}
                        onChange={(e) => setCarName(e.target.value)}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="newCarBrand">Brand</label>
                      <input
                        type="text"
                        id="newCarBrand"
                        className="form-control"
                        placeholder="e.g. Ford"
                        value={carBrand}
                        onChange={(e) => setCarBrand(e.target.value)}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="newCarReg">Registration Plate</label>
                      <input
                        type="text"
                        id="newCarReg"
                        className="form-control"
                        placeholder="e.g. DX-710-FD"
                        value={carReg}
                        onChange={(e) => setCarReg(e.target.value)}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="newCarType">Category</label>
                      <select
                        id="newCarType"
                        className="form-control"
                        value={carType}
                        onChange={(e) => setCarType(e.target.value)}
                      >
                        <option value="Luxury">Luxury</option>
                        <option value="Sports">Sports</option>
                        <option value="SUV">SUV</option>
                        <option value="Electric">Electric</option>
                        <option value="Economy">Economy</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="newCarFuel">Fuel Type</label>
                      <select
                        id="newCarFuel"
                        className="form-control"
                        value={carFuel}
                        onChange={(e) => setCarFuel(e.target.value)}
                      >
                        <option value="Petrol">Petrol</option>
                        <option value="Diesel">Diesel</option>
                        <option value="Electric">Electric</option>
                        <option value="Hybrid">Hybrid</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="newCarTransmission">Transmission</label>
                      <select
                        id="newCarTransmission"
                        className="form-control"
                        value={carTransmission}
                        onChange={(e) => setCarTransmission(e.target.value)}
                      >
                        <option value="Automatic">Automatic</option>
                        <option value="Manual">Manual</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="newCarSeats">Seats</label>
                      <input
                        type="number"
                        id="newCarSeats"
                        className="form-control"
                        min={1}
                        max={9}
                        value={carSeats}
                        onChange={(e) => setCarSeats(e.target.value)}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="newCarPriceHour">Price / Hour ($)</label>
                      <input
                        type="number"
                        id="newCarPriceHour"
                        className="form-control"
                        min={1}
                        value={carPriceHour}
                        onChange={(e) => setCarPriceHour(e.target.value)}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="newCarPriceDay">Price / Day ($)</label>
                      <input
                        type="number"
                        id="newCarPriceDay"
                        className="form-control"
                        min={1}
                        value={carPriceDay}
                        onChange={(e) => setCarPriceDay(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="add-car-grid" style={{ marginTop: '1rem' }}>
                    <div className="form-group">
                      <label className="form-label" htmlFor="newCarImage">Image URL (Optional)</label>
                      <input
                        type="url"
                        id="newCarImage"
                        className="form-control"
                        placeholder="https://images.unsplash.com/..."
                        value={carImage}
                        onChange={(e) => setCarImage(e.target.value)}
                      />
                    </div>

                    <div className="form-group" style={{ gridColumn: 'span 2' }}>
                      <label className="form-label" htmlFor="newCarFeatures">Features (comma-separated)</label>
                      <input
                        type="text"
                        id="newCarFeatures"
                        className="form-control"
                        value={carFeatures}
                        onChange={(e) => setCarFeatures(e.target.value)}
                      />
                    </div>
                  </div>

                  <div style={{ marginTop: '1.25rem', display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                    <button
                      type="button"
                      className="btn btn-outline"
                      style={{ padding: '0.55rem 1.25rem' }}
                      onClick={() => setShowAddCarForm(false)}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      style={{ padding: '0.55rem 1.5rem' }}
                    >
                      Save Vehicle
                    </button>
                  </div>
                </form>
              )}

              {/* Fleet Cards Grid */}
              <div className="fleet-admin-grid">
                {cars.map((car) => {
                  const availClass = car.availability.toLowerCase();

                  return (
                    <div key={car.id} className="fleet-admin-card">
                      <div className="fleet-card-img-box">
                        <img
                          src={car.image || CAR_FALLBACK_IMAGE}
                          alt={`${car.brand} ${car.name}`}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = CAR_FALLBACK_IMAGE;
                          }}
                        />
                        <span className={`fleet-availability-pill ${availClass}`}>
                          {car.availability}
                        </span>
                      </div>

                      <div className="fleet-card-body">
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                            <h3 style={{ fontSize: '1.05rem' }}>{car.name}</h3>
                            <span className="car-category-tag" style={{ marginRight: 0 }}>{car.type}</span>
                          </div>
                          <div className="fleet-card-meta" style={{ marginTop: '0.35rem' }}>
                            <span>{car.brand} • {car.registration}</span>
                            <strong style={{ color: 'var(--color-primary)' }}>${car.pricePerDay}/day</strong>
                          </div>
                        </div>

                        <div className="fleet-card-meta">
                          <span><i className="fa-solid fa-gas-pump"></i> {car.fuel}</span>
                          <span><i className="fa-solid fa-gear"></i> {car.transmission}</span>
                          <span><i className="fa-solid fa-user"></i> {car.seats} Seats</span>
                        </div>

                        {/* Quick Availability Toggle Buttons */}
                        <div className="fleet-toggle-group">
                          <button
                            type="button"
                            className={`fleet-toggle-btn ${car.availability === 'Available' ? 'active-available' : ''}`}
                            onClick={() => handleToggleAvailability(car.id, 'Available')}
                          >
                            Available
                          </button>
                          <button
                            type="button"
                            className={`fleet-toggle-btn ${car.availability === 'Booked' ? 'active-booked' : ''}`}
                            onClick={() => handleToggleAvailability(car.id, 'Booked')}
                          >
                            Booked
                          </button>
                          <button
                            type="button"
                            className={`fleet-toggle-btn ${car.availability === 'Maintenance' ? 'active-maintenance' : ''}`}
                            onClick={() => handleToggleAvailability(car.id, 'Maintenance')}
                          >
                            Maintenance
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
