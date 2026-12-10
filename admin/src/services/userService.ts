import { apiClient } from '../API/api';
import { ENDPOINTS } from '../API/endpoints';

export const userService = {
  async getRegisteredUserCount(): Promise<number> {
    const response = await apiClient.get<{ count: number }>(ENDPOINTS.USERS.COUNT);
    return response.count;
  },
};
