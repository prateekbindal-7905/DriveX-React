// src/components/CarCard/CarCard.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Car, CAR_FALLBACK_IMAGE } from '../../services/carService';
import './CarCard.css';

// Props Interface: CarCard receives 'car' object and optional 'index' for staggered animation
interface CarCardProps {
  car: Car;
  index?: number;
}

// Functional Component for Individual Car Card
function CarCard({ car, index = 0 }: CarCardProps) {
  // Simple calculation for animation delay
  const delay = (index % 3) * 100 + 100;

  // Fallback handler if an image URL ever fails to load
  const handleImageError = (event: React.SyntheticEvent<HTMLImageElement>) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = CAR_FALLBACK_IMAGE;
  };

  // Distinct category badge accent for quick visual scanning
  let badgeClass = 'car-badge';
  if (car.type === 'Budget') {
    badgeClass = 'car-badge badge-budget';
  } else if (car.type === 'Sedan') {
    badgeClass = 'car-badge badge-sedan';
  } else if (car.type === 'SUV') {
    badgeClass = 'car-badge badge-suv';
  }

  return (
    <div className={`car-card slide-up delay-${delay}`}>
      {/* Car Image and Category Badge */}
      <div className="car-img-wrapper">
        <img
          src={car.image || CAR_FALLBACK_IMAGE}
          alt={`${car.brand} ${car.name}`}
          loading="lazy"
          onError={handleImageError}
        />
        <div className={badgeClass}>{car.type}</div>
      </div>

      {/* Car Info Details */}
      <div className="car-details">
        <h3 className="car-title">{car.name}</h3>
        <div className="car-brand">{car.brand}</div>

        {/* Specifications */}
        <div className="car-specs">
          <div><i className="fa-solid fa-gas-pump"></i> {car.fuel}</div>
          <div><i className="fa-solid fa-gear"></i> {car.transmission}</div>
          <div><i className="fa-solid fa-user"></i> {car.seats} Seats</div>
          <div><i className="fa-solid fa-clock"></i> ${car.pricePerHour}/hr</div>
        </div>

        {/* Price and Details Link */}
        <div className="car-footer">
          <div className="car-price">
            <span className="price">${car.pricePerDay}</span>
            <span className="unit">/day</span>
          </div>
          <Link to={`/car-details?id=${car.id}`} className="btn btn-outline">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CarCard;
