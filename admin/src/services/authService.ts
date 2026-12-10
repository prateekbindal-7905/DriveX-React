import { apiClient } from '../API/api';
import { ENDPOINTS } from '../API/endpoints';

const ADMIN_AUTH_SESSION_KEY = 'drivex_admin_auth';

export const authService = {
  async adminLogin(identifier: string, password: string): Promise<void> {
    await apiClient.post<{ message: string }>(ENDPOINTS.AUTH.ADMIN_LOGIN, { identifier, password });
    sessionStorage.setItem(ADMIN_AUTH_SESSION_KEY, 'true');
  },

  isAdminAuthenticated(): boolean {
    return sessionStorage.getItem(ADMIN_AUTH_SESSION_KEY) === 'true';
  },

  adminLogout(): void {
    sessionStorage.removeItem(ADMIN_AUTH_SESSION_KEY);
  },
};
