import type { AuthResponse } from '../types';
import type { LoginFormData } from '../schemas/login.schema';

export const authService = {
  login: async (data: LoginFormData): Promise<AuthResponse> => {
    // const response = await api.post('/auth/login', data);
    // return response.data;
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          user: { id: '1', email: data.email, name: 'Admin User', role: 'admin' },
          token: 'fake-jwt-token',
          refreshToken: 'fake-refresh-token',
        });
      }, 1000);
    });
  },
};
