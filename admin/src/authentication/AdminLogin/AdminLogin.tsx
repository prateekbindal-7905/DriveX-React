// src/authentication/AdminLogin/AdminLogin.tsx
// Standalone Admin Login Page
// Default demo credentials (defined in authService.ts):
// Username: admin (or admin@drivex.com) | Password: drivex123

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import BrandLogo from '../../components/BrandLogo/BrandLogo';
import './AdminLogin.css';

function AdminLogin() {
  useDocumentTitle('DriveX | Admin Login');

  const navigate = useNavigate();

  // Controlled form inputs
  const [identifier, setIdentifier] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  // If already logged in as admin, go straight to Admin Dashboard
  useEffect(() => {
    if (authService.isAdminAuthenticated()) {
      navigate('/', { replace: true });
    }
  }, [navigate]);

  const handleFormSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMessage('');

    if (identifier.trim() === '') {
      setErrorMessage('Please enter your admin username or email.');
      return;
    }

    if (password.trim() === '') {
      setErrorMessage('Please enter your password.');
      return;
    }

    try {
      await authService.adminLogin(identifier, password);
      navigate('/', { replace: true });
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Unable to sign in as admin.');
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card slide-up">
        <div className="admin-login-header">
          <div className="admin-login-brand">
            <BrandLogo size="lg" showTagline={true} />
          </div>
          <div>
            <span className="admin-shield-badge">
              <i className="fa-solid fa-shield-halved"></i> Restricted Portal
            </span>
          </div>
          <h1 className="admin-login-title">Admin Sign In</h1>
          <p className="admin-login-subtitle">
            Sign in with administrator credentials to manage bookings and fleet.
          </p>
        </div>

        {/* Inline Error Message */}
        {errorMessage && (
          <div className="admin-login-error">
            <i className="fa-solid fa-circle-exclamation"></i>
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleFormSubmit} noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="adminIdentifier">
              Username or Email
            </label>
            <input
              type="text"
              id="adminIdentifier"
              className="form-control"
              placeholder="admin or admin@drivex.com"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              autoComplete="username"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="adminPassword">
              Password
            </label>
            <div className="admin-password-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                id="adminPassword"
                className="form-control"
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
              <button
                type="button"
                className="admin-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                <i className={`fa-solid ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', padding: '0.9rem', marginTop: '0.25rem' }}
          >
            Sign In to Admin Panel
          </button>
        </form>

        <div className="admin-demo-box">
          <strong>Demo Credentials:</strong> <code>admin</code> / <code>drivex123</code>
        </div>

        <div className="admin-login-footer">
          <a href="http://localhost:5173">
            <i className="fa-solid fa-arrow-left"></i> Return to DriveX Website
          </a>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
