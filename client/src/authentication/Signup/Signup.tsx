// src/authentication/Signup/Signup.tsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';
import { useDriveX } from '../../context/DriveXContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import BrandLogo from '../../components/BrandLogo/BrandLogo';
import './Signup.css';

// Functional Component for Signup
function Signup() {
  // Custom Hook: Set browser document title
  useDocumentTitle('DriveX | Sign Up');

  // Global State via useContext: Updates global user state directly
  const { loginUser } = useDriveX();

  // React State: Controlled Form Inputs
  const [name, setName] = useState<string>('');
  const [username, setUsername] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);
  const [phone, setPhone] = useState<string>('');
  const [dob, setDob] = useState<string>('');
  const [gender, setGender] = useState<string>('');

  // React State: Feedback and Loading
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const navigate = useNavigate();
  const today = new Date();
  const maxDob = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  // Separate Event Handlers
  const handleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
  };

  const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
  };

  const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value);
  };

  const handleConfirmPasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setConfirmPassword(event.target.value);
  };

  // Event Handler: Form Submission
  const handleFormSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMessage('');

    // Form Validation using simple if/else
    if (name.trim() === '') {
      setErrorMessage('Please enter your full name.');
      return;
    }

    if (!email.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    if (password.length < 8) {
      setErrorMessage('Password must be at least 8 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    setIsLoading(true);

    // Call authentication service
    try {
      const user = await authService.signup(name, email, password, {
        username,
        phone,
        dob,
        gender,
      });
      loginUser(user);
      navigate('/cars');
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Unable to create your account.');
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
            <h1 className="auth-title">Create an Account</h1>
            <p className="auth-subtitle">Join DriveX to experience effortless luxury car rentals.</p>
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
              <label className="form-label" htmlFor="signupName">Full Name</label>
              <input 
                type="text" 
                id="signupName"
                className="form-control" 
                placeholder="John Doe" 
                value={name}
                onChange={handleNameChange}
                autoComplete="name"
                maxLength={100}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="signupUsername">Username</label>
              <input
                type="text"
                id="signupUsername"
                className="form-control"
                placeholder="john_doe"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                autoComplete="username"
                minLength={3}
                maxLength={30}
                pattern="[A-Za-z0-9._]{3,30}"
                title="Use 3-30 letters, numbers, dots, or underscores."
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="signupEmail">Email Address</label>
              <input 
                type="email" 
                id="signupEmail"
                className="form-control" 
                placeholder="name@example.com" 
                value={email}
                onChange={handleEmailChange}
                autoComplete="email"
                maxLength={150}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="signupPassword">Password</label>
              <div className="password-input-wrapper">
                <input 
                  type={showPassword ? 'text' : 'password'}
                  id="signupPassword"
                  className="form-control" 
                  placeholder="At least 8 characters" 
                  value={password}
                  onChange={handlePasswordChange}
                  onInput={(event) => event.currentTarget.setCustomValidity('')}
                  onInvalid={(event) => event.currentTarget.setCustomValidity('Password must be at least 8 characters long.')}
                  autoComplete="new-password"
                  minLength={8}
                  maxLength={100}
                  title="Password must be at least 8 characters long."
                  required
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

            <div className="form-group">
              <label className="form-label" htmlFor="signupPhone">Phone Number</label>
              <input
                type="tel"
                id="signupPhone"
                className="form-control"
                placeholder="+1 555 123 4567"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                autoComplete="tel"
                minLength={7}
                maxLength={20}
                pattern="(?=.*[0-9])[+0-9() .-]{7,20}"
                title="Enter a valid phone number."
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="signupDob">Date of Birth</label>
              <input
                type="date"
                id="signupDob"
                className="form-control"
                value={dob}
                onChange={(event) => setDob(event.target.value)}
                max={maxDob}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="signupGender">Gender</label>
              <select
                id="signupGender"
                className="form-control"
                value={gender}
                onChange={(event) => setGender(event.target.value)}
                required
              >
                <option value="" disabled>Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="confirmPassword">Confirm Password</label>
              <div className="password-input-wrapper">
                <input 
                  type={showConfirmPassword ? 'text' : 'password'}
                  id="confirmPassword"
                  className="form-control" 
                  placeholder="Re-enter password" 
                  value={confirmPassword}
                  onChange={handleConfirmPasswordChange}
                  autoComplete="new-password"
                  minLength={8}
                  required
                />
                <button
                  type="button"
                  className="password-visibility-toggle"
                  onClick={() => setShowConfirmPassword((visible) => !visible)}
                  aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                  aria-pressed={showConfirmPassword}
                >
                  <i className={`fa-solid ${showConfirmPassword ? 'fa-eye-slash' : 'fa-eye'}`} aria-hidden="true"></i>
                </button>
              </div>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary" 
              style={{ width: '100%', padding: '0.9rem', marginTop: '0.5rem' }}
              disabled={isLoading}
            >
              {isLoading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <div className="auth-footer">
            Already have an account? <Link to="/login">Sign In</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;
