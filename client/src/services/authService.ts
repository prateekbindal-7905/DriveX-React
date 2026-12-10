import { apiClient } from '../API/api';
import { ENDPOINTS } from '../API/endpoints';

export interface User {
  id: string;
  name: string;
  email: string;
  username?: string;
  phone?: string;
  dob?: string;
  gender?: string;
  city?: string;
  newsletter?: boolean;
}

export interface SignupExtraDetails {
  username: string;
  phone: string;
  dob: string;
  gender: string;
  city?: string;
  newsletter?: boolean;
}

export interface ProfileUpdateDetails {
  fullName: string;
  username: string;
  phoneNumber: string;
  dob: string;
  gender: string;
}

const USER_STORAGE_KEY = 'drivex_user';
const REMEMBER_EMAIL_STORAGE_KEY = 'drivex_remembered_email';

export const authService = {
  getCurrentUser(): User | null {
    const stored = localStorage.getItem(USER_STORAGE_KEY);
    if (!stored) return null;
    try {
      return JSON.parse(stored) as User;
    } catch {
      localStorage.removeItem(USER_STORAGE_KEY);
      return null;
    }
  },

  getRememberedEmail(): string {
    return localStorage.getItem(REMEMBER_EMAIL_STORAGE_KEY) || '';
  },

  isAuthenticated(): boolean {
    return this.getCurrentUser() !== null;
  },

  async login(email: string, password: string, rememberMe = false): Promise<User> {
    const user = await apiClient.post<User>(ENDPOINTS.AUTH.LOGIN, { email, password });
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    if (rememberMe) {
      localStorage.setItem(REMEMBER_EMAIL_STORAGE_KEY, email);
    } else {
      localStorage.removeItem(REMEMBER_EMAIL_STORAGE_KEY);
    }
    return user;
  },

  async signup(
    name: string,
    email: string,
    password: string,
    extraDetails: SignupExtraDetails
  ): Promise<User> {
    const user = await apiClient.post<User>(ENDPOINTS.AUTH.SIGNUP, {
      fullName: name,
      email,
      password,
      phoneNumber: extraDetails.phone,
      username: extraDetails.username,
      dob: extraDetails.dob,
      gender: extraDetails.gender,
      city: extraDetails.city,
    });
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    return user;
  },

  async getProfile(userId: string): Promise<User> {
    const user = await apiClient.get<User>(`${ENDPOINTS.AUTH.PROFILE}/${encodeURIComponent(userId)}`);
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    return user;
  },

  async updateProfile(userId: string, details: ProfileUpdateDetails): Promise<User> {
    const user = await apiClient.put<User>(
      `${ENDPOINTS.AUTH.PROFILE}/${encodeURIComponent(userId)}`,
      details
    );
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    return user;
  },

  logout(): void {
    localStorage.removeItem(USER_STORAGE_KEY);
  },
};
