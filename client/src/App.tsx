// client/src/App.tsx
import React, { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './components/Home/Home';
import Cars from './components/Cars/Cars';
import CarDetails from './components/CarDetails/CarDetails';
import Booking from './components/Booking/Booking';
import About from './components/About/About';
import FAQ from './components/FAQ/FAQ';
import Contact from './components/Contact/Contact';
import Login from './authentication/Login/Login';
import Signup from './authentication/Signup/Signup';
import MyInfo from './components/MyInfo/MyInfo';
import MyBookings from './components/MyBookings/MyBookings';
import './App.css';

// Helper Component: Automatically scrolls the window to the top whenever the route changes
function ScrollToTopOnNavigate() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

// Main Client App Component
function App() {
  return (
    <div className="app-container">
      <ScrollToTopOnNavigate />

      <Header />

      <main className="main-content">
        <Routes>
          {/* Main Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/index.html" element={<Navigate to="/" replace />} />

          <Route path="/cars" element={<Cars />} />
          <Route path="/cars.html" element={<Navigate to="/cars" replace />} />

          <Route path="/car-details" element={<CarDetails />} />
          <Route path="/car-details.html" element={<CarDetails />} />

          <Route path="/booking" element={<Booking />} />
          <Route path="/booking.html" element={<Navigate to="/booking" replace />} />

          <Route path="/about" element={<About />} />
          <Route path="/about.html" element={<Navigate to="/about" replace />} />

          <Route path="/faq" element={<FAQ />} />
          <Route path="/faq.html" element={<Navigate to="/faq" replace />} />

          <Route path="/contact" element={<Contact />} />
          <Route path="/contact.html" element={<Navigate to="/contact" replace />} />

          {/* Authentication & User Account Pages */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/my-info" element={<MyInfo />} />
          <Route path="/my-bookings" element={<MyBookings />} />

          {/* Catch-all fallback route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
