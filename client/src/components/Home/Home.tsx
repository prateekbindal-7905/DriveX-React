// src/components/Home/Home.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useCars } from '../../hooks/useCars';
import { carService } from '../../services/carService';
import CarCard from '../CarCard/CarCard';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import heroImg from '../../assets/images/hero.png';
import whyChooseUsImg from '../../assets/images/other images/why-choose-us.jpg';
import ctaBgImg from '../../assets/images/other images/cta-bg.jpg';
import avatar1Img from '../../assets/images/other images/avatar-1.jpg';
import avatar2Img from '../../assets/images/other images/avatar-2.jpg';
import avatar3Img from '../../assets/images/other images/avatar-3.jpg';
import './Home.css';

// Functional Component for the Homepage
function Home() {
  // Custom Hook 1: Set browser tab title
  useDocumentTitle('DriveX | Premium Car Rental');

  // Custom Hook 2: Fetch cars data using useEffect with loading & error states
  const { cars, isLoading, errorMessage } = useCars();

  // Show a balanced 6-car featured fleet (Budget, Sedan, SUV, Electric, Luxury)
  const featuredCars = cars.length > 0 ? carService.getFeaturedCars(cars) : [];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section 
        className="hero" 
        style={{
          background: `linear-gradient(to right, rgba(10, 10, 10, 0.9) 30%, rgba(10, 10, 10, 0.3)), url(${heroImg}) center/cover no-repeat`
        }}
      >
        <div className="container fade-in">
          <div className="hero-content">
            <h1>Experience the Drive of Your Life</h1>
            <p>Premium car rentals at affordable rates. Choose from our extensive fleet of luxury, sports, and economy vehicles for your next journey.</p>
            <div className="flex gap-md">
              <Link to="/cars" className="btn btn-primary">
                Browse Cars <i className="fa-solid fa-arrow-right"></i>
              </Link>
              <Link to="/about" className="btn btn-outline">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Fleet Section */}
      <section className="section" style={{ background: 'var(--color-surface)' }}>
        <div className="container">
          <div className="text-center slide-up">
            <h2 className="section-title">Featured <span className="text-primary">Fleet</span></h2>
            <p className="section-subtitle">Explore our most popular vehicles available for immediate booking.</p>
          </div>

          {/* Conditional Rendering: Show loading, error, or cars */}
          {isLoading && (
            <div className="text-center" style={{ padding: '2rem 0', color: 'var(--color-text-muted)' }}>
              <h3>Loading featured cars...</h3>
            </div>
          )}

          {errorMessage && (
            <div className="text-center" style={{ padding: '2rem 0', color: '#ef4444' }}>
              <h3>{errorMessage}</h3>
            </div>
          )}

          {!isLoading && !errorMessage && (
            <div className="grid grid-cols-3 gap-lg" id="homeFeaturedCars">
              {featuredCars.map((car, index) => (
                <CarCard key={car.id} car={car} index={index} />
              ))}
            </div>
          )}

          <div className="text-center" style={{ marginTop: 'var(--space-xl)' }}>
            <Link to="/cars" className="btn btn-outline">
              View All Vehicles
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="section">
        <div className="container">
          <div className="text-center slide-up delay-100">
            <h2 className="section-title">How It <span className="text-primary">Works</span></h2>
            <p className="section-subtitle">Rent your dream car in three simple steps.</p>
          </div>

          <div className="grid grid-cols-3 gap-lg text-center">
            <div className="slide-up delay-200" style={{ padding: 'var(--space-lg)', background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: 'var(--glass-border)' }}>
              <div style={{ fontSize: '3rem', color: 'var(--color-primary)', marginBottom: '1rem' }}>
                <i className="fa-solid fa-car"></i>
              </div>
              <h3 style={{ marginBottom: '0.5rem' }}>1. Choose a Car</h3>
              <p className="text-muted">Browse our wide selection of premium vehicles and find the perfect match for your needs.</p>
            </div>
            <div className="slide-up delay-300" style={{ padding: 'var(--space-lg)', background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: 'var(--glass-border)' }}>
              <div style={{ fontSize: '3rem', color: 'var(--color-primary)', marginBottom: '1rem' }}>
                <i className="fa-solid fa-calendar-check"></i>
              </div>
              <h3 style={{ marginBottom: '0.5rem' }}>2. Book &amp; Pay</h3>
              <p className="text-muted">Select your dates, confirm the booking, and securely pay the required security deposit.</p>
            </div>
            <div className="slide-up delay-400" style={{ padding: 'var(--space-lg)', background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: 'var(--glass-border)' }}>
              <div style={{ fontSize: '3rem', color: 'var(--color-primary)', marginBottom: '1rem' }}>
                <i className="fa-solid fa-key"></i>
              </div>
              <h3 style={{ marginBottom: '0.5rem' }}>3. Drive Away</h3>
              <p className="text-muted">Verify your documents at pickup, get the keys, and enjoy the ultimate driving experience.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section" style={{ background: 'var(--color-surface)' }}>
        <div className="container">
          <div className="grid grid-cols-2 gap-xl items-center why-choose-us">
            <div className="slide-in-right">
              <img 
                src={whyChooseUsImg} 
                alt="Why Choose Us" 
              />
            </div>
            <div className="slide-up delay-200">
              <h2 className="section-title">Why Choose <span className="text-primary">DriveX</span>?</h2>
              <p className="text-muted" style={{ marginBottom: '1.5rem', fontSize: '1.125rem' }}>
                We offer more than just car rentals. We provide a seamless, premium experience tailored to your journey.
              </p>

              <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{ color: 'var(--color-primary)', fontSize: '1.5rem' }}>
                    <i className="fa-solid fa-check-circle"></i>
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.125rem' }}>Quality Assured Vehicles</h4>
                    <p className="text-muted" style={{ fontSize: '0.875rem' }}>All our cars are regularly serviced and maintained to the highest standards.</p>
                  </div>
                </li>
                <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{ color: 'var(--color-primary)', fontSize: '1.5rem' }}>
                    <i className="fa-solid fa-check-circle"></i>
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.125rem' }}>Transparent Pricing</h4>
                    <p className="text-muted" style={{ fontSize: '0.875rem' }}>No hidden fees. You see exactly what you pay for during checkout.</p>
                  </div>
                </li>
                <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{ color: 'var(--color-primary)', fontSize: '1.5rem' }}>
                    <i className="fa-solid fa-check-circle"></i>
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.125rem' }}>24/7 Roadside Assistance</h4>
                    <p className="text-muted" style={{ fontSize: '0.875rem' }}>Drive with peace of mind knowing we're always here to help.</p>
                  </div>
                </li>
              </ul>
              <Link to="/about" className="btn btn-primary">
                Discover More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section">
        <div className="container">
          <div className="text-center slide-up">
            <h2 className="section-title">What Our <span className="text-primary">Clients Say</span></h2>
            <p className="section-subtitle">Real experiences from our satisfied customers.</p>
          </div>

          <div className="grid grid-cols-3 gap-lg">
            {/* Testimonial 1 */}
            <div className="testimonial-card slide-up delay-100">
              <i className="fa-solid fa-quote-right" style={{ position: 'absolute', top: '1rem', right: '1rem', fontSize: '2rem', color: 'var(--color-border)' }}></i>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                <img src={avatar1Img} alt="Michael R." style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover' }} />
                <div>
                  <h4 style={{ margin: 0 }}>Michael R.</h4>
                  <div style={{ color: 'var(--color-accent)', fontSize: '0.875rem' }}>
                    <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i>
                  </div>
                </div>
              </div>
              <p className="text-muted" style={{ fontStyle: 'italic' }}>
                "The BMW M4 I rented was in pristine condition. The booking process was incredibly smooth, and the staff at pickup were very professional."
              </p>
            </div>

            {/* Testimonial 2 */}
            <div className="testimonial-card slide-up delay-200">
              <i className="fa-solid fa-quote-right" style={{ position: 'absolute', top: '1rem', right: '1rem', fontSize: '2rem', color: 'var(--color-border)' }}></i>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                <img src={avatar2Img} alt="Sarah T." style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover' }} />
                <div>
                  <h4 style={{ margin: 0 }}>Sarah T.</h4>
                  <div style={{ color: 'var(--color-accent)', fontSize: '0.875rem' }}>
                    <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i>
                  </div>
                </div>
              </div>
              <p className="text-muted" style={{ fontStyle: 'italic' }}>
                "Rented an SUV for a family trip. Highly recommend DriveX. The transparent pricing with no hidden fees is exactly what I look for in a rental company."
              </p>
            </div>

            {/* Testimonial 3 */}
            <div className="testimonial-card slide-up delay-300">
              <i className="fa-solid fa-quote-right" style={{ position: 'absolute', top: '1rem', right: '1rem', fontSize: '2rem', color: 'var(--color-border)' }}></i>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                <img src={avatar3Img} alt="David K." style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover' }} />
                <div>
                  <h4 style={{ margin: 0 }}>David K.</h4>
                  <div style={{ color: 'var(--color-accent)', fontSize: '0.875rem' }}>
                    <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-regular fa-star"></i>
                  </div>
                </div>
              </div>
              <p className="text-muted" style={{ fontStyle: 'italic' }}>
                "Great experience overall. The security deposit process was clearly explained, and I got my refund promptly after returning the Tesla Model 3."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section 
        className="section cta-section"
        style={{
          background: `linear-gradient(rgba(10, 10, 10, 0.8), rgba(10, 10, 10, 0.8)), url(${ctaBgImg}) center/cover fixed`
        }}
      >
        <div className="container text-center slide-up">
          <h2 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'white' }}>Ready for your next adventure?</h2>
          <p style={{ fontSize: '1.25rem', color: '#d1d5db', marginBottom: '2rem', maxWidth: '600px', marginInline: 'auto' }}>
            Book your dream car today and experience the road like never before.
          </p>
          <Link to="/cars" className="btn btn-primary" style={{ fontSize: '1.125rem', padding: '1rem 2rem' }}>
            Start Your Journey
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
