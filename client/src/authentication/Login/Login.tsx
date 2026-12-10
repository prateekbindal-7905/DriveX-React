// src/authentication/Login/Login.tsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';
import { useDriveX } from '../../context/DriveXContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import BrandLogo from '../../components/BrandLogo/BrandLogo';
import './Login.css';

// Functional Component for Login
function Login() {
  // Custom Hook: Set browser tab title
  useDocumentTitle('DriveX | Login');

  // Global State via useContext: Updates global user state directly
  const { loginUser } = useDriveX();

  // React State: Controlled Form Inputs
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);

  // React State: Feedback and Loading
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const navigate = useNavigate();

  // Event Handlers for inputs
  const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
  };

  const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value);
  };

  // Event Handler: Form Submission
  const handleFormSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMessage('');

    // Basic Validation using simple if/else
    if (email.trim() === '') {
      setErrorMessage('Please enter your email address.');
      return;
    }

    if (!email.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    if (password.trim() === '') {
      setErrorMessage('Please enter your password.');
      return;
    }

    setIsLoading(true);

    // Call authentication service
    try {
      const user = await authService.login(email, password);
      loginUser(user);
      navigate('/cars');
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Unable to sign in.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="container" style={{ display: 'flex', justifyContent: 'center' }}>
        <div className="auth-card slide-up">
          <div className="auth-header">
            <Link to="/" className="logo">
              <BrandLogo size="lg" showTagline={true} />
            </Link>
            <h1 className="auth-title">Welcome Back</h1>
            <p className="auth-subtitle">Sign in to book your dream ride and manage rentals.</p>
          </div>

          {/* Conditional Rendering: Show error message if present */}
          {errorMessage && (
            <div className="auth-error">
              <i className="fa-solid fa-circle-exclamation" style={{ marginRight: '6px' }}></i>
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleFormSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="loginEmail">Email Address</label>
              <input 
                type="email" 
                id="loginEmail"
                className="form-control" 
                placeholder="name@example.com" 
                value={email}
                onChange={handleEmailChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="loginPassword">Password</label>
              <div className="password-input-wrapper">
                <input 
                  type={showPassword ? 'text' : 'password'}
                  id="loginPassword"
                  className="form-control" 
                  placeholder="••••••••" 
                  value={password}
                  onChange={handlePasswordChange}
                />
                <button
                  type="button"
                  className="password-visibility-toggle"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                >
                  <i className={`fa-solid ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`} aria-hidden="true"></i>
                </button>
              </div>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary" 
              style={{ width: '100%', padding: '0.9rem', marginTop: '0.5rem' }}
              disabled={isLoading}
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="auth-demo-hint">
            <strong>Demo Account:</strong> demo@drivex.com / drivex123
          </div>

          <div className="auth-footer">
            Don't have an account? <Link to="/signup">Create one now</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
