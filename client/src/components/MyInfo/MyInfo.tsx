import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDriveX } from '../../context/DriveXContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { authService, ProfileUpdateDetails } from '../../services/authService';
import './MyInfo.css';

function formatDob(dob?: string) {
  if (!dob) return 'Not provided';
  const [year, month, day] = dob.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString();
}

function MyInfo() {
  useDocumentTitle('DriveX | My Info');

  const { currentUser, loginUser, logoutUser } = useDriveX();
  const navigate = useNavigate();
  const userId = currentUser?.id;
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [form, setForm] = useState<ProfileUpdateDetails>({
    fullName: '',
    username: '',
    phoneNumber: '',
    dob: '',
    gender: '',
  });

  useEffect(() => {
    if (!userId) return;
    let active = true;
    setIsLoading(true);
    setErrorMessage('');

    authService.getProfile(userId)
      .then((user) => {
        if (active) loginUser(user);
      })
      .catch((error: Error) => {
        if (active) setErrorMessage(error.message || 'Unable to load your profile.');
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [userId]);

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  const startEditing = () => {
    if (!currentUser) return;
    setForm({
      fullName: currentUser.name || '',
      username: currentUser.username || '',
      phoneNumber: currentUser.phone || '',
      dob: currentUser.dob || '',
      gender: currentUser.gender || '',
    });
    setErrorMessage('');
    setSuccessMessage('');
    setIsEditing(true);
  };

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!currentUser) return;
    setErrorMessage('');
    setSuccessMessage('');
    setIsSaving(true);
    try {
      const updatedUser = await authService.updateProfile(currentUser.id, form);
      loginUser(updatedUser);
      setIsEditing(false);
      setSuccessMessage('Your profile details have been updated.');
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Unable to update your profile.');
    } finally {
      setIsSaving(false);
    }
  };

  if (!currentUser) {
    return (
      <section className="section my-info-section">
        <div className="container text-center fade-in">
          <div className="my-info-card">
            <h2 style={{ marginBottom: '0.75rem' }}>You are not logged in</h2>
            <p className="text-muted" style={{ marginBottom: '1.5rem' }}>
              Please log in to view your account information.
            </p>
            <Link to="/login" className="btn btn-primary">
              Go to Log In
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const profileFields = [
    { label: 'Full Name', value: currentUser.name || 'Not provided' },
    { label: 'Username', value: currentUser.username ? `@${currentUser.username}` : 'Not provided' },
    { label: 'Email Address', value: currentUser.email },
    { label: 'Phone Number', value: currentUser.phone || 'Not provided' },
    { label: 'Date of Birth', value: formatDob(currentUser.dob) },
    { label: 'Gender', value: currentUser.gender || 'Not provided' },
  ];

  return (
    <section className="section my-info-section">
      <div className="container">
        <div className="text-center fade-in" style={{ marginBottom: '2.5rem' }}>
          <h1 className="section-title">
            My <span className="text-primary">Info</span>
          </h1>
          <p className="section-subtitle">Manage and review your DriveX account details.</p>
        </div>

        <div className="my-info-card slide-up">
          <div className="my-info-header">
            <div className="my-info-avatar">
              <i className="fa-solid fa-user"></i>
            </div>
            <div>
              <h2 style={{ marginBottom: '0.25rem' }}>{currentUser.name}</h2>
              <p className="text-muted">{currentUser.email}</p>
            </div>
          </div>

          {errorMessage && <div className="auth-error" role="alert">{errorMessage}</div>}
          {successMessage && <p className="my-info-success" role="status">{successMessage}</p>}
          {isLoading && <p className="text-muted" role="status">Refreshing your profile...</p>}

          {isEditing ? (
            <form onSubmit={handleSave}>
              <div className="my-info-grid">
                <div className="form-group">
                  <label className="form-label" htmlFor="profileFullName">Full Name</label>
                  <input
                    id="profileFullName"
                    className="form-control"
                    type="text"
                    value={form.fullName}
                    onChange={(event) => setForm({ ...form, fullName: event.target.value })}
                    maxLength={100}
                    autoComplete="name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="profileUsername">Username</label>
                  <input
                    id="profileUsername"
                    className="form-control"
                    type="text"
                    value={form.username}
                    onChange={(event) => setForm({ ...form, username: event.target.value })}
                    minLength={3}
                    maxLength={30}
                    pattern="[A-Za-z0-9._]{3,30}"
                    title="Use 3-30 letters, numbers, dots, or underscores."
                    autoComplete="username"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="profileEmail">Email Address</label>
                  <input id="profileEmail" className="form-control" type="email" value={currentUser.email} readOnly />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="profilePhone">Phone Number</label>
                  <input
                    id="profilePhone"
                    className="form-control"
                    type="tel"
                    value={form.phoneNumber}
                    onChange={(event) => setForm({ ...form, phoneNumber: event.target.value })}
                    minLength={7}
                    maxLength={20}
                    pattern="(?=.*[0-9])[+0-9() .-]{7,20}"
                    title="Enter a valid phone number."
                    autoComplete="tel"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="profileDob">Date of Birth</label>
                  <input
                    id="profileDob"
                    className="form-control"
                    type="date"
                    value={form.dob}
                    onChange={(event) => setForm({ ...form, dob: event.target.value })}
                    max={new Date().toISOString().slice(0, 10)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="profileGender">Gender</label>
                  <select
                    id="profileGender"
                    className="form-control"
                    value={form.gender}
                    onChange={(event) => setForm({ ...form, gender: event.target.value })}
                    required
                  >
                    <option value="" disabled>Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
              <div className="my-info-actions">
                <button type="submit" className="btn btn-primary" disabled={isSaving}>
                  {isSaving ? 'Saving...' : 'Save Changes'}
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  disabled={isSaving}
                  onClick={() => {
                    setIsEditing(false);
                    setErrorMessage('');
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <>
              <div className="my-info-grid">
                {profileFields.map((field) => (
                  <div className="my-info-field" key={field.label}>
                    <div className="my-info-label">{field.label}</div>
                    <div className="my-info-value">{field.value}</div>
                  </div>
                ))}
              </div>

              <div className="my-info-actions">
                <button type="button" onClick={startEditing} className="btn btn-primary">
                  Edit Details
                </button>
                <Link to="/my-bookings" className="btn btn-primary">
                  <i className="fa-solid fa-calendar-check"></i> View My Bookings
                </Link>
                <Link to="/cars" className="btn btn-outline">
                  Browse Cars
                </Link>
                <button type="button" onClick={handleLogout} className="btn btn-outline" style={{ borderColor: '#ef4444', color: '#ef4444' }}>
                  <i className="fa-solid fa-right-from-bracket"></i> Log Out
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default MyInfo;
