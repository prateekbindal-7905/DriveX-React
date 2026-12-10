// src/components/Footer/Footer.tsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import BrandLogo from '../BrandLogo/BrandLogo';
import './Footer.css';

// Functional Component for Footer
function Footer() {
  // React State: Show or hide the Scroll-To-Top button
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  // useEffect Hook: Listen to window scroll to show the button after 300px
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Event Handler: Smooth scroll to the top of the page
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <>
      <footer>
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <Link to="/" className="logo" style={{ marginBottom: '1rem', display: 'inline-flex' }}>
                <BrandLogo size="md" showTagline={true} />
              </Link>
              <p>Providing premium and reliable car rental services across the country. Your journey, our priority.</p>
              <div className="social-icons">
                <a href="#facebook" aria-label="Facebook"><i className="fa-brands fa-facebook-f"></i></a>
                <a href="#twitter" aria-label="Twitter"><i className="fa-brands fa-twitter"></i></a>
                <a href="#instagram" aria-label="Instagram"><i className="fa-brands fa-instagram"></i></a>
                <a href="#linkedin" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
              </div>
            </div>

            <div className="footer-col">
              <h3>Quick Links</h3>
              <div className="footer-links">
                <Link to="/">Home</Link>
                <Link to="/cars">Our Cars</Link>
                <Link to="/about">About Us</Link>
                <Link to="/faq">FAQ</Link>
                <Link to="/contact">Contact Us</Link>
              </div>
            </div>

            <div className="footer-col">
              <h3>Legal</h3>
              <div className="footer-links">
                <a href="#terms">Terms &amp; Conditions</a>
                <a href="#privacy">Privacy Policy</a>
                <a href="#rental">Rental Agreement</a>
                <a href="#deposit">Deposit Policy</a>
              </div>
            </div>

            <div className="footer-col">
              <h3>Contact Info</h3>
              <div className="footer-links">
                <a href="tel:+1234567890">
                  <i className="fa-solid fa-phone" style={{ marginRight: '8px' }}></i> +1 (234) 567-890
                </a>
                <a href="mailto:support@drivex.com">
                  <i className="fa-solid fa-envelope" style={{ marginRight: '8px' }}></i> support@drivex.com
                </a>
                <p style={{ marginTop: '0.5rem', display: 'flex', gap: '8px' }}>
                  <i className="fa-solid fa-location-dot" style={{ marginTop: '4px', color: 'var(--color-primary)' }}></i>
                  123 Rental Ave, Cityville, State 12345
                </p>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2026 DriveX Car Rentals. All Rights Reserved. (Frontend Demo)</p>
          </div>
        </div>
      </footer>

      {/* Conditional Rendering: Show button only when user has scrolled down */}
      {showScrollTop && (
        <button 
          id="scrollTopBtn" 
          title="Go to top" 
          onClick={handleScrollToTop} 
          aria-label="Scroll to top"
        >
          <i className="fa-solid fa-arrow-up"></i>
        </button>
      )}
    </>
  );
}

export default Footer;
