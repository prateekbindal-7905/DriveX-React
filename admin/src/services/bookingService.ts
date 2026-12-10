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

export const bookingService = {
  async getAllBookings(): Promise<BookingData[]> {
    return apiClient.get<BookingData[]>(ENDPOINTS.BOOKINGS.GET_ALL);
  },

  async updateBookingStatus(bookingId: string, status: BookingStatus): Promise<BookingData> {
    return apiClient.put<BookingData>(ENDPOINTS.BOOKINGS.STATUS(bookingId), { status });
  },

  async cancelBooking(bookingId: string): Promise<BookingData> {
    return apiClient.delete<BookingData>(ENDPOINTS.BOOKINGS.DELETE_ADMIN(bookingId));
  },
};
