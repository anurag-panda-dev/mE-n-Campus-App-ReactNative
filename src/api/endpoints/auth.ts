import apiClient from '../client';
import { LoginCredentials, RegisterData, AuthResponse } from '../../types';
import { mockLogin, mockRegister, mockLogout } from '../mockApi';
import config from '../../config/env';

/**
 * Authentication API endpoints
 */

/**
 * Login user
 * POST /auth/login
 */
export const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  console.log('Login called with:', { username: credentials.username, useMockApi: config.useMockApi });
  
  // Use mock API if enabled
  if (config.useMockApi) {
    console.log('Using mock API for login');
    const result = await mockLogin(credentials);
    console.log('Mock login result:', result);
    return result;
  }

  // FastAPI expects form data for OAuth2 password flow
  const formData = new FormData();
  formData.append('username', credentials.username);
  formData.append('password', credentials.password);

  const response = await apiClient.post<AuthResponse>('/auth/login', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
};

/**
 * Register new user
 * POST /auth/register
 */
export const register = async (data: RegisterData): Promise<AuthResponse> => {
  // Use mock API if enabled
  if (config.useMockApi) {
    console.log('Using mock API for register');
    return mockRegister(data);
  }

  const response = await apiClient.post<AuthResponse>('/auth/register', data);
  return response.data;
};

/**
 * Logout user
 * POST /auth/logout
 */
export const logout = async (): Promise<void> => {
  // Use mock API if enabled
  if (config.useMockApi) {
    console.log('Using mock API for logout');
    return mockLogout();
  }

  try {
    await apiClient.post('/auth/logout');
  } catch (error) {
    // Log error but don't throw - we'll clear local storage anyway
    console.error('Logout API error:', error);
  }
};
