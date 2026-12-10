export const BASE_API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';
export const API_ORIGIN = BASE_API_URL.replace(/\/api\/?$/, '');

export const ENDPOINTS = {
  CARS: {
    GET_ALL: '/cars',
    GET_BY_ID: (id: number | string) => `/cars/${id}`,
    AVAILABILITY: (id: number | string) => `/cars/${id}/availability`,
  },
  BOOKINGS: {
    CREATE: '/bookings',
    GET_ALL: '/bookings',
    GET_USER_BOOKINGS: (userId: number | string) => `/bookings/user/${userId}`,
    STATUS: (id: number | string) => `/bookings/${id}/status`,
    CANCEL: (id: number | string, userId: number | string) =>
      `/bookings/${id}?userId=${encodeURIComponent(userId)}`,
    DELETE_ADMIN: (id: number | string) => `/bookings/${id}/admin`,
  },
  AUTH: {
    LOGIN: '/auth/login',
    SIGNUP: '/auth/signup',
    ADMIN_LOGIN: '/auth/admin/login',
    PROFILE: '/auth/profile',
  },
  PAYMENTS: {
    GET_BY_BOOKING: (bookingId: number | string) => `/payments/booking/${bookingId}`,
  },
};
