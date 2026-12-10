export const BASE_API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';
export const API_ORIGIN = BASE_API_URL.replace(/\/api\/?$/, '');

export const ENDPOINTS = {
  CARS: {
    GET_ALL: '/cars',
    GET_BY_ID: (id: number | string) => `/cars/${id}`,
    AVAILABILITY: (id: number | string) => `/cars/${id}/availability`,
  },
  BOOKINGS: {
    GET_ALL: '/bookings',
    STATUS: (id: number | string) => `/bookings/${id}/status`,
    DELETE_ADMIN: (id: number | string) => `/bookings/${id}/admin`,
  },
  AUTH: {
    ADMIN_LOGIN: '/auth/admin/login',
  },
  USERS: {
    COUNT: '/auth/users/count',
  },
};
