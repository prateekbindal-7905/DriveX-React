// src/components/Header/Header.tsx
import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useDriveX } from '../../context/DriveXContext';
import AccountDropdown from '../AccountDropdown/AccountDropdown';
import BrandLogo from '../BrandLogo/BrandLogo';
import './Header.css';

// Functional Component for Header / Navbar
function Header() {
  // Global Auth State via useContext
  const { currentUser } = useDriveX();

  // 1. Component State: Open and close the mobile navigation menu
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  // 2. Component State: Track whether page has scrolled down
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  const location = useLocation();
  const isHomePage = location.pathname === '/';

  // useEffect Hook: Add scroll listener on mount and cleanup on unmount
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    // Cleanup function when component unmounts
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Event Handlers
  const handleToggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleCloseMenu = () => {
    setIsMenuOpen(false);
  };

  // Sticky class applies if user scrolled down or is on an inner page
  const navbarClassName = `navbar ${(!isHomePage || isScrolled) ? 'scrolled' : ''}`;

  return (
    <nav className={navbarClassName} id="navbar">
      <div className="container nav-container">
        {/* Brand Logo */}
        <Link to="/" className="logo" onClick={handleCloseMenu}>
          <BrandLogo size="md" showTagline={true} />
        </Link>

        {/* Navigation Links (Controlled with isMenuOpen state) */}
        <div className={`nav-links ${isMenuOpen ? 'active' : ''}`} id="navLinks">
          <NavLink 
            to="/" 
            className={({ isActive }) => (isActive ? 'active' : '')}
            onClick={handleCloseMenu}
          >
            Home
          </NavLink>
          <NavLink 
            to="/cars" 
            className={({ isActive }) => (isActive ? 'active' : '')}
            onClick={handleCloseMenu}
          >
            Cars
          </NavLink>
          <NavLink 
            to="/about" 
            className={({ isActive }) => (isActive ? 'active' : '')}
            onClick={handleCloseMenu}
          >
            About
          </NavLink>
          <NavLink 
            to="/faq" 
            className={({ isActive }) => (isActive ? 'active' : '')}
            onClick={handleCloseMenu}
          >
            FAQ
          </NavLink>
          <NavLink 
            to="/contact" 
            className={({ isActive }) => (isActive ? 'active' : '')}
            onClick={handleCloseMenu}
          >
            Contact
          </NavLink>

          {/* Right-side Authentication Actions */}
          <div className="nav-auth-actions">
            {currentUser ? (
              <AccountDropdown onOptionSelect={handleCloseMenu} />
            ) : (
              <>
                <Link
                  to="/login"
                  className="nav-auth-btn nav-btn-login"
                  onClick={handleCloseMenu}
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="nav-auth-btn nav-btn-signup"
                  onClick={handleCloseMenu}
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <button 
          type="button"
          className="menu-toggle" 
          id="menuToggle" 
          onClick={handleToggleMenu} 
          aria-label="Toggle navigation menu"
        >
          <i className={`fa-solid ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
        </button>
      </div>
    </nav>
  );
}

export default Header;
