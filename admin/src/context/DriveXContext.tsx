import React, { createContext, useContext, useEffect, useState } from 'react';
import { bookingService, BookingData, BookingStatus } from '../services/bookingService';
import { carService, Car, CarAvailability } from '../services/carService';

interface DriveXContextValue {
  bookings: BookingData[];
  cars: Car[];
  errorMessage: string;
  updateBookingStatus: (bookingId: string, status: BookingStatus) => Promise<void>;
  deleteBooking: (bookingId: string) => Promise<void>;
  resetDemoBookings: () => Promise<void>;
  addCar: (carInput: Omit<Car, 'id'>) => Promise<Car>;
  updateCarAvailability: (carId: number, availability: CarAvailability) => Promise<void>;
}

const DriveXContext = createContext<DriveXContextValue | undefined>(undefined);

export function DriveXProvider({ children }: { children: React.ReactNode }) {
  const [bookings, setBookings] = useState<BookingData[]>([]);
  const [cars, setCars] = useState<Car[]>([]);
  const [errorMessage, setErrorMessage] = useState('');

  const loadData = async () => {
    try {
      const [bookingData, carData] = await Promise.all([
        bookingService.getAllBookings(),
        carService.fetchAllCars(),
      ]);
      setBookings(bookingData);
      setCars(carData);
      setErrorMessage('');
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Unable to load admin data.');
    }
  };

  useEffect(() => {
    void loadData();
  }, []);

  const updateBookingStatus = async (bookingId: string, status: BookingStatus) => {
    try {
      const updated = await bookingService.updateBookingStatus(bookingId, status);
      setBookings((existing) => existing.map((booking) => booking.id === bookingId ? updated : booking));
      setErrorMessage('');
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Unable to update booking.');
    }
  };

  const deleteBooking = async (bookingId: string) => {
    try {
      const updated = await bookingService.cancelBooking(bookingId);
      setBookings((existing) => existing.map((booking) => booking.id === bookingId ? updated : booking));
      setErrorMessage('');
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Unable to cancel booking.');
    }
  };

  const resetDemoBookings = loadData;

  const addCar = async (carInput: Omit<Car, 'id'>) => {
    try {
      const created = await carService.addCar(carInput);
      setCars((existing) => [...existing, created]);
      setErrorMessage('');
      return created;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to add car.';
      setErrorMessage(message);
      throw new Error(message);
    }
  };

  const updateCarAvailability = async (carId: number, availability: CarAvailability) => {
    try {
      const updated = await carService.updateAvailability(carId, availability);
      setCars((existing) => existing.map((car) => car.id === carId ? updated : car));
      setErrorMessage('');
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Unable to update car availability.');
    }
  };

  return (
    <DriveXContext.Provider value={{
      bookings,
      cars,
      errorMessage,
      updateBookingStatus,
      deleteBooking,
      resetDemoBookings,
      addCar,
      updateCarAvailability,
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
