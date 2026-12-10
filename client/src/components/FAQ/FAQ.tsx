// src/components/FAQ/FAQ.tsx
import React, { useState } from 'react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './FAQ.css';

// Interface for FAQ item
interface FaqEntry {
  question: string;
  answer: string;
}

// Static FAQ Data
const faqsData: FaqEntry[] = [
  {
    question: "How do I rent a car?",
    answer: "Renting a car is simple. Browse our cars page, choose your desired vehicle, select your dates on the booking page, fill in your details, and confirm the booking. You will receive a confirmation email with further instructions."
  },
  {
    question: "What documents are required?",
    answer: "To pick up the car, you must present a valid government-issued Driving License and a secondary form of identification (like an Aadhaar Card, Passport, or National ID) at the time of pickup. Both documents must be in the driver's name."
  },
  {
    question: "What is the security deposit?",
    answer: "A fully refundable security deposit of $500 is required for all rentals. This amount is held on your credit card at the time of booking and covers any potential incidental damages or late fees."
  },
  {
    question: "How is the deposit refunded?",
    answer: "The security deposit is automatically released back to your original payment method upon the safe return of the vehicle. It typically takes 3-5 business days for the funds to reflect in your account, depending on your bank."
  },
  {
    question: "Can I cancel my booking?",
    answer: "Yes, you can cancel your booking up to 24 hours before your scheduled pickup time for a full refund. Cancellations made within 24 hours of pickup may be subject to a one-day rental cancellation fee."
  },
  {
    question: "What happens if I return the car late?",
    answer: "We offer a 1-hour grace period for returns. Beyond that, you will be charged an additional hourly rate or a full day's rate depending on the length of the delay. Please contact us if you know you will be running late."
  }
];

// Functional Component for FAQ Accordion
function FAQ() {
  // Custom Hook: Set browser document title
  useDocumentTitle('DriveX | Frequently Asked Questions');

  // React State: Track which FAQ item is currently expanded (or null if none)
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Event Handler: Toggle FAQ accordion on click
  const handleToggleFaq = (index: number) => {
    // If clicked item is already active, close it (set null). Otherwise open it.
    if (activeIndex === index) {
      setActiveIndex(null);
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <div className="faq-page">
      {/* Page Header */}
      <section className="section faq-page-header">
        <div className="container text-center fade-in">
          <h1 className="section-title">Frequently Asked <span className="text-primary">Questions</span></h1>
          <p className="section-subtitle">Everything you need to know about renting a car with DriveX.</p>
        </div>
      </section>

      {/* FAQ Accordion List */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div className="slide-up delay-100">
            {faqsData.map((faq, index) => {
              const isOpen = activeIndex === index;

              return (
                <div 
                  key={index} 
                  className={`faq-item ${isOpen ? 'active' : ''}`}
                >
                  {/* Clickable question bar */}
                  <div 
                    className="faq-question" 
                    onClick={() => handleToggleFaq(index)}
                    role="button"
                    tabIndex={0}
                  >
                    {faq.question}
                    <i className="fa-solid fa-chevron-down faq-icon"></i>
                  </div>

                  {/* Expandable answer */}
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

export default FAQ;
