// src/components/Contact/Contact.tsx
import React, { useState, useRef, useEffect } from 'react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './Contact.css';

// Functional Component for Contact Page
// Demonstrates both Controlled Components (using useState) and Uncontrolled Components (using useRef)
function Contact() {
  // Custom Hook: Set page title
  useDocumentTitle('DriveX | Contact Us');

  // 1. Controlled Components using useState:
  // React state is the single source of truth for these inputs.
  const [firstName, setFirstName] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');

  // 2. Uncontrolled Component using useRef:
  // Demonstrates useRef where the DOM handles the input value directly rather than state.
  const subjectInputRef = useRef<HTMLInputElement>(null);

  // 3. useRef for DOM focus: Auto-focus the first name input on component mount
  const firstNameInputRef = useRef<HTMLInputElement>(null);

  // Loading state during form submission
  const [isSending, setIsSending] = useState<boolean>(false);
  // Feedback state
  const [feedbackMessage, setFeedbackMessage] = useState<string>('');

  // Focus the first input field on initial mount
  useEffect(() => {
    if (firstNameInputRef.current) {
      firstNameInputRef.current.focus();
    }
  }, []);

  // Event Handler: Form Submission
  const handleFormSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setFeedbackMessage('');

    // Form Validation using simple if/else
    if (firstName.trim() === '') {
      alert('Please enter your first name.');
      return;
    }

    if (lastName.trim() === '') {
      alert('Please enter your last name.');
      return;
    }

    if (!email.includes('@')) {
      alert('Please enter a valid email address.');
      return;
    }

    // Reading value from Uncontrolled Component using useRef:
    const subjectValue = subjectInputRef.current ? subjectInputRef.current.value : '';
    if (subjectValue.trim() === '') {
      alert('Please enter a message subject.');
      return;
    }

    if (message.trim() === '') {
      alert('Please enter your message.');
      return;
    }

    // Trigger sending simulation
    setIsSending(true);

    setTimeout(() => {
      alert('Thank you for contacting DriveX! Our team will get back to you shortly.');

      // Reset Controlled Inputs using useState
      setFirstName('');
      setLastName('');
      setEmail('');
      setMessage('');

      // Reset Uncontrolled Input using DOM reference
      if (subjectInputRef.current) {
        subjectInputRef.current.value = '';
      }

      setIsSending(false);
      setFeedbackMessage('Your message has been sent successfully!');
    }, 1000);
  };

  return (
    <div className="contact-page">
      {/* Page Header */}
      <section className="section contact-page-header">
        <div className="container text-center fade-in">
          <h1 className="section-title">Get in <span className="text-primary">Touch</span></h1>
          <p className="section-subtitle">We're here to help and answer any questions you might have.</p>
        </div>
      </section>

      {/* Main Section */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="contact-grid">
            {/* Left: Contact Info */}
            <div className="slide-in-right delay-100">
              <h2 style={{ marginBottom: '1.5rem' }}>Contact Information</h2>
              <p className="text-muted" style={{ marginBottom: '2rem' }}>
                Fill out the form and our team will get back to you within 24 hours.
              </p>

              <div className="contact-info-list">
                <div className="contact-info-item">
                  <div className="contact-icon-box">
                    <i className="fa-solid fa-location-dot"></i>
                  </div>
                  <div>
                    <h4 style={{ marginBottom: '0.25rem' }}>Our Location</h4>
                    <p className="text-muted">123 Rental Ave, Cityville, State 12345</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-icon-box">
                    <i className="fa-solid fa-phone"></i>
                  </div>
                  <div>
                    <h4 style={{ marginBottom: '0.25rem' }}>Phone Number</h4>
                    <p className="text-muted">+1 (234) 567-8900</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-icon-box">
                    <i className="fa-solid fa-envelope"></i>
                  </div>
                  <div>
                    <h4 style={{ marginBottom: '0.25rem' }}>Email Address</h4>
                    <p className="text-muted">support@drivex.com</p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="contact-map-placeholder">
                <i className="fa-solid fa-map-location-dot" style={{ fontSize: '3rem', marginBottom: '1rem' }}></i>
                <span>Google Maps Integration Here</span>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="slide-up delay-200">
              <form className="contact-form-card" id="contactForm" onSubmit={handleFormSubmit}>
                <h3 style={{ marginBottom: '1.5rem' }}>Send us a Message</h3>

                {feedbackMessage && (
                  <div style={{ background: 'rgba(16, 185, 129, 0.15)', border: '1px solid #10b981', color: '#6ee7b7', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }}>
                    <i className="fa-solid fa-circle-check" style={{ marginRight: '6px' }}></i>
                    {feedbackMessage}
                  </div>
                )}

                {/* Controlled Input: First Name with focus ref */}
                <div className="grid grid-cols-2 gap-md">
                  <div className="form-group">
                    <label className="form-label" htmlFor="firstNameInput">First Name (Controlled)</label>
                    <input 
                      ref={firstNameInputRef}
                      type="text" 
                      id="firstNameInput"
                      className="form-control" 
                      placeholder="John"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                    />
                  </div>

                  {/* Controlled Input: Last Name */}
                  <div className="form-group">
                    <label className="form-label" htmlFor="lastNameInput">Last Name (Controlled)</label>
                    <input 
                      type="text" 
                      id="lastNameInput"
                      className="form-control" 
                      placeholder="Doe"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                    />
                  </div>
                </div>

                {/* Controlled Input: Email */}
                <div className="form-group">
                  <label className="form-label" htmlFor="emailInput">Email (Controlled)</label>
                  <input 
                    type="email" 
                    id="emailInput"
                    className="form-control" 
                    placeholder="john@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                {/* Uncontrolled Input: Subject using useRef */}
                <div className="form-group">
                  <label className="form-label" htmlFor="subjectInput">
                    Subject (Uncontrolled with useRef)
                  </label>
                  <input 
                    ref={subjectInputRef}
                    type="text" 
                    id="subjectInput"
                    className="form-control" 
                    placeholder="Rental Inquiry"
                    defaultValue="Rental Inquiry"
                  />
                </div>

                {/* Controlled Input: Message */}
                <div className="form-group">
                  <label className="form-label" htmlFor="messageInput">Message (Controlled)</label>
                  <textarea 
                    id="messageInput"
                    className="form-control" 
                    rows={5} 
                    style={{ resize: 'vertical' }}
                    placeholder="Write your message here..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  style={{ width: '100%', padding: '1rem' }}
                  disabled={isSending}
                >
                  {isSending ? (
                    <>
                      <i className="fa-solid fa-spinner fa-spin"></i> Sending...
                    </>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
