import { apiClient } from '../API/api';
import { ENDPOINTS } from '../API/endpoints';

export type BookingStatus = 'Pending' | 'Accepted' | 'Rejected' | 'Completed' | 'Cancelled';

export interface BookingData {
  id?: string;
  userId?: string;
  carId: number;
  carName: string;
  carCategory?: string;
  registration?: string;
  pickupLocation: string;
  pickupDate: string;
  returnDate: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  totalDays: number;
  totalPrice: number;
  securityDeposit: number;
  finalTotal: number;
  status?: BookingStatus;
  paymentStatus?: string;
  createdAt?: string;
}

export const FIXED_SECURITY_DEPOSIT = 500;

export const bookingService = {
  async getUserBookings(userId: string): Promise<BookingData[]> {
    return apiClient.get<BookingData[]>(ENDPOINTS.BOOKINGS.GET_USER_BOOKINGS(userId));
  },

  async createBooking(booking: BookingData): Promise<BookingData> {
    return apiClient.post<BookingData>(ENDPOINTS.BOOKINGS.CREATE, {
      userId: booking.userId ? Number(booking.userId) : null,
      carId: booking.carId,
      pickupLocation: booking.pickupLocation,
      pickupDate: booking.pickupDate,
      returnDate: booking.returnDate,
      firstName: booking.firstName,
      lastName: booking.lastName,
      email: booking.email,
      phone: booking.phone,
    });
  },

  async cancelBooking(bookingId: string, userId: string): Promise<BookingData> {
    return apiClient.delete<BookingData>(ENDPOINTS.BOOKINGS.CANCEL(bookingId, userId));
  },
};
