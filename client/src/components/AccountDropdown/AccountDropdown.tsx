// src/components/AccountDropdown/AccountDropdown.tsx
import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDriveX } from '../../context/DriveXContext';
import './AccountDropdown.css';

interface AccountDropdownProps {
  onOptionSelect?: () => void;
}

function AccountDropdown({ onOptionSelect }: AccountDropdownProps) {
  // Global Auth State via useContext
  const { currentUser, logoutUser } = useDriveX();
  const navigate = useNavigate();

  // Dropdown open/close state
  const [isOpen, setIsOpen] = useState<boolean>(false);

  // Ref for detecting clicks outside the dropdown
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside or pressing Esc
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  // Only render the User Profile pill dropdown when authenticated
  if (!currentUser) {
    return null;
  }

  const handleToggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleOptionClick = () => {
    setIsOpen(false);
    if (onOptionSelect) {
      onOptionSelect();
    }
  };

  const handleLogoutClick = () => {
    logoutUser();
    setIsOpen(false);
    if (onOptionSelect) {
      onOptionSelect();
    }
    navigate('/');
  };

  return (
    <div className="account-dropdown" ref={dropdownRef}>
      {/* High-Visibility User Profile Pill Trigger */}
      <button
        type="button"
        className={`account-trigger-btn ${isOpen ? 'open' : ''}`}
        onClick={handleToggleDropdown}
        aria-expanded={isOpen}
        aria-haspopup="menu"
      >
        <i className="fa-solid fa-user"></i>
        <span className="account-trigger-label">{currentUser.name}</span>
        <i className="fa-solid fa-chevron-down account-chevron"></i>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="account-menu" role="menu">
          <Link
            to="/my-info"
            className="account-menu-item"
            role="menuitem"
            onClick={handleOptionClick}
          >
            <i className="fa-solid fa-id-card"></i>
            <span>My Info</span>
          </Link>

          <Link
            to="/my-bookings"
            className="account-menu-item"
            role="menuitem"
            onClick={handleOptionClick}
          >
            <i className="fa-solid fa-calendar-check"></i>
            <span>Bookings</span>
          </Link>

          <div className="account-menu-divider"></div>

          <button
            type="button"
            className="account-menu-item logout-item"
            role="menuitem"
            onClick={handleLogoutClick}
          >
            <i className="fa-solid fa-right-from-bracket"></i>
            <span>Log Out</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default AccountDropdown;
