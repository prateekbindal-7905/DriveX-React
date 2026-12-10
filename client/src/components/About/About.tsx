// src/components/About/About.tsx
import React, { useState, useEffect } from 'react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import ourVisionImg from '../../assets/images/other images/our-vision.jpg';
import avatar1Img from '../../assets/images/other images/avatar-1.jpg';
import avatar2Img from '../../assets/images/other images/avatar-2.jpg';
import avatar3Img from '../../assets/images/other images/avatar-3.jpg';
import './About.css';

// Functional Component for About Page
function About() {
  // Custom Hook: Set browser document title
  useDocumentTitle('DriveX | About Us');

  // React State: Statistics numbers
  const [fleetCount, setFleetCount] = useState<number>(0);
  const [customerCount, setCustomerCount] = useState<number>(0);
  const [satisfactionRate, setSatisfactionRate] = useState<number>(0);
  const [cityCount, setCityCount] = useState<number>(0);

  // useEffect Hook: Counter animation effect on mount
  // Dependency array [] means this runs only once when component mounts
  useEffect(() => {
    // Set target numbers after component mounts
    const timer = setTimeout(() => {
      setFleetCount(150);
      setCustomerCount(25);
      setSatisfactionRate(99);
      setCityCount(50);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="about-page">
      {/* Page Header */}
      <section className="section about-page-header">
        <div className="container text-center fade-in">
          <h1 className="section-title">About <span className="text-primary">DriveX</span></h1>
          <p className="section-subtitle">Redefining the car rental experience with premium vehicles and unmatched service.</p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="grid grid-cols-2 gap-xl items-center">
            <div className="slide-in-right delay-100">
              <img 
                src={ourVisionImg} 
                alt="Our Vision" 
                style={{ borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-subtle)', width: '100%', objectFit: 'cover' }}
              />
            </div>
            <div className="slide-up delay-200">
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Our <span className="text-primary">Mission</span></h2>
              <p className="text-muted" style={{ marginBottom: '1.5rem', fontSize: '1.125rem', lineHeight: '1.8' }}>
                At DriveX, our mission is to provide an accessible, seamless, and luxurious car rental experience. We believe that the journey is just as important as the destination, which is why we offer a meticulously curated fleet of vehicles to suit every taste and need.
              </p>

              <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', marginTop: '2rem' }}>Our <span className="text-primary">Vision</span></h2>
              <p className="text-muted" style={{ fontSize: '1.125rem', lineHeight: '1.8' }}>
                To become the industry standard for modern car rentals, integrating cutting-edge technology with unparalleled customer service to create a globally trusted brand.
              </p>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="stats-grid">
            <div className="stat-card slide-up delay-100">
              <div className="stat-number">{fleetCount}+</div>
              <p className="text-muted">Premium Vehicles</p>
            </div>
            <div className="stat-card slide-up delay-200">
              <div className="stat-number">{customerCount}k+</div>
              <p className="text-muted">Happy Drivers</p>
            </div>
            <div className="stat-card slide-up delay-300">
              <div className="stat-number">{satisfactionRate}%</div>
              <p className="text-muted">Satisfaction Rate</p>
            </div>
            <div className="stat-card slide-up delay-400">
              <div className="stat-number">{cityCount}+</div>
              <p className="text-muted">Pickup Locations</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section" style={{ background: 'var(--color-surface)' }}>
        <div className="container">
          <div className="text-center slide-up">
            <h2 className="section-title">Meet Our <span className="text-primary">Team</span></h2>
            <p className="section-subtitle">The passionate individuals driving our success.</p>
          </div>

          <div className="grid grid-cols-3 gap-lg text-center">
            {/* CEO */}
            <div className="team-card slide-up delay-100" style={{ background: 'var(--color-bg)' }}>
              <img 
                src={avatar1Img} 
                alt="James Wilson" 
                style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover', margin: '0 auto 1rem', border: '4px solid var(--color-surface)' }}
              />
              <h3>James Wilson</h3>
              <p className="text-primary" style={{ marginBottom: '1rem', fontWeight: 500 }}>Founder &amp; CEO</p>
              <div className="social-icons" style={{ justifyContent: 'center' }}>
                <a href="#linkedin" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
                <a href="#twitter" aria-label="Twitter"><i className="fa-brands fa-twitter"></i></a>
              </div>
            </div>

            {/* COO */}
            <div className="team-card slide-up delay-200" style={{ background: 'var(--color-bg)' }}>
              <img 
                src={avatar2Img} 
                alt="Emily Chen" 
                style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover', margin: '0 auto 1rem', border: '4px solid var(--color-surface)' }}
              />
              <h3>Emily Chen</h3>
              <p className="text-primary" style={{ marginBottom: '1rem', fontWeight: 500 }}>Chief Operating Officer</p>
              <div className="social-icons" style={{ justifyContent: 'center' }}>
                <a href="#linkedin" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
                <a href="#twitter" aria-label="Twitter"><i className="fa-brands fa-twitter"></i></a>
              </div>
            </div>

            {/* CTO / Fleet */}
            <div className="team-card slide-up delay-300" style={{ background: 'var(--color-bg)' }}>
              <img 
                src={avatar3Img} 
                alt="Michael Ross" 
                style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover', margin: '0 auto 1rem', border: '4px solid var(--color-surface)' }}
              />
              <h3>Michael Ross</h3>
              <p className="text-primary" style={{ marginBottom: '1rem', fontWeight: 500 }}>Head of Fleet Operations</p>
              <div className="social-icons" style={{ justifyContent: 'center' }}>
                <a href="#linkedin" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
                <a href="#twitter" aria-label="Twitter"><i className="fa-brands fa-twitter"></i></a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
