// src/components/CarDetails/CarDetails.tsx
import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { carService, Car, CAR_FALLBACK_IMAGE } from '../../services/carService';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './CarDetails.css';

// Functional Component for Car Details View
function CarDetails() {
  const [searchParams] = useSearchParams();

  // React State: Store the selected car
  const [car, setCar] = useState<Car | null>(null);
  // React State: Loading and error states
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string>('');

  // Extract ID from query string (?id=1)
  const carId = searchParams.get('id') || '1';

  // Custom Hook: Dynamic page title based on the loaded car
  useDocumentTitle(car ? `${car.name} | DriveX` : 'Car Details | DriveX');

  // useEffect Hook: Load car details whenever carId changes
  useEffect(() => {
    setIsLoading(true);
    setErrorMessage('');

    carService.getCarById(carId)
      .then(setCar)
      .catch((error: Error) => setErrorMessage(error.message || 'Failed to load vehicle details.'))
      .finally(() => setIsLoading(false));
  }, [carId]);

  // Conditional Rendering 1: Loading
  if (isLoading) {
    return (
      <section className="section car-details-section">
        <div className="container text-center" style={{ padding: '5rem 0' }}>
          <h2>Loading Car Details...</h2>
        </div>
      </section>
    );
  }

  // Conditional Rendering 2: Error / Not found
  if (errorMessage || !car) {
    return (
      <section className="section car-details-section">
        <div className="container text-center" style={{ padding: '5rem 0' }}>
          <h2>{errorMessage || 'Car Not Found'}</h2>
          <p className="text-muted" style={{ marginTop: '1rem' }}>
            Please select a car from our{' '}
            <Link to="/cars" className="text-primary">Fleet Page</Link>.
          </p>
        </div>
      </section>
    );
  }

  const handleImageError = (event: React.SyntheticEvent<HTMLImageElement>) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = CAR_FALLBACK_IMAGE;
  };

  // Normal UI Render
  return (
    <div className="car-details-page">
      <section className="section car-details-section">
        <div className="container" id="carDetailsContent">
          <div className="car-details-grid">
            {/* Left: Car Gallery Image */}
            <div className="car-gallery slide-in-right">
              <img
                src={car.image || CAR_FALLBACK_IMAGE}
                alt={`${car.brand} ${car.name}`}
                onError={handleImageError}
              />
            </div>

            {/* Right: Car Information & Booking CTA */}
            <div className="car-info fade-in delay-200">
              <div className="car-badge car-info-badge">{car.type}</div>
              <h1 className="car-info-title">{car.name}</h1>
              <p className="text-muted car-info-brand">{car.brand}</p>

              {/* Specifications */}
              <div className="car-specs grid grid-cols-2 gap-md" style={{ marginBottom: '2rem', fontSize: '1rem' }}>
                <div><i className="fa-solid fa-gas-pump"></i> {car.fuel}</div>
                <div><i className="fa-solid fa-gear"></i> {car.transmission}</div>
                <div><i className="fa-solid fa-user"></i> {car.seats} Seats</div>
                <div><i className="fa-solid fa-snowflake"></i> AC</div>
              </div>

              {/* Pricing breakdown */}
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ marginBottom: '1rem' }}>Pricing</h3>
                <div className="car-pricing-box">
                  <div>
                    <div className="car-pricing-val">${car.pricePerHour}</div>
                    <div className="text-muted">per hour</div>
                  </div>
                  <div style={{ borderLeft: '1px solid var(--color-border)', paddingLeft: '1.5rem' }}>
                    <div className="car-pricing-val">${car.pricePerDay}</div>
                    <div className="text-muted">per day</div>
                  </div>
                </div>
              </div>

              {/* Features List rendered with array.map() */}
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ marginBottom: '1rem' }}>Features</h3>
                <ul className="features-list text-muted">
                  {car.features.map((feature, index) => (
                    <li key={index}>
                      <i className="fa-solid fa-check"></i> {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Important Info Card */}
              <div className="important-info-box">
                <h4 style={{ marginBottom: '0.5rem', color: 'var(--color-primary)' }}>
                  <i className="fa-solid fa-circle-info"></i> Important Information
                </h4>
                <p className="text-muted" style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                  A fully refundable security deposit of $500 is required for this vehicle.
                </p>
                <p className="text-muted" style={{ fontSize: '0.875rem' }}>
                  Valid government-issued documents (Driving License &amp; ID) are required at pickup.
                </p>
              </div>

              {/* Link to Booking Page */}
              <Link 
                to={`/booking?id=${car.id}`} 
                className="btn btn-primary" 
                style={{ width: '100%', padding: '1rem', fontSize: '1.125rem' }}
              >
                Book This Car Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default CarDetails;
