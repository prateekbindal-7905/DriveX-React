import React, { createContext, useContext, useEffect, useState } from 'react';
import { authService, User } from '../services/authService';
import { bookingService, BookingData } from '../services/bookingService';

interface DriveXContextValue {
  currentUser: User | null;
  bookings: BookingData[];
  bookingError: string;
  loginUser: (user: User) => void;
  logoutUser: () => void;
  addBooking: (booking: BookingData) => Promise<BookingData>;
  deleteBooking: (bookingId: string) => Promise<void>;
}

const DriveXContext = createContext<DriveXContextValue | undefined>(undefined);

export function DriveXProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(() => authService.getCurrentUser());
  const [bookings, setBookings] = useState<BookingData[]>([]);
  const [bookingError, setBookingError] = useState('');

  useEffect(() => {
    if (!currentUser) {
      setBookings([]);
      return;
    }

    let active = true;
    setBookingError('');
    bookingService.getUserBookings(currentUser.id)
      .then((items) => {
        if (active) setBookings(items);
      })
      .catch((error: Error) => {
        if (active) setBookingError(error.message);
      });

    return () => {
      active = false;
    };
  }, [currentUser]);

  const loginUser = (user: User) => setCurrentUser(user);

  const logoutUser = () => {
    authService.logout();
    setCurrentUser(null);
  };

  const addBooking = async (booking: BookingData): Promise<BookingData> => {
    const savedBooking = await bookingService.createBooking(booking);
    if (currentUser) setBookings((existing) => [savedBooking, ...existing]);
    return savedBooking;
  };

  const deleteBooking = async (bookingId: string): Promise<void> => {
    if (!currentUser) throw new Error('Please sign in to cancel this booking.');
    const updated = await bookingService.cancelBooking(bookingId, currentUser.id);
    setBookings((existing) => existing.map((booking) => booking.id === bookingId ? updated : booking));
  };

  return (
    <DriveXContext.Provider value={{
      currentUser,
      bookings,
      bookingError,
      loginUser,
      logoutUser,
      addBooking,
      deleteBooking,
    }}>
      {children}
    </DriveXContext.Provider>
  );
}

export function useDriveX(): DriveXContextValue {
  const context = useContext(DriveXContext);
  if (!context) throw new Error('useDriveX must be used inside a DriveXProvider');
  return context;
}
