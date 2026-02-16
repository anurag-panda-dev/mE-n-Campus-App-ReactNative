/**
 * Mock API for development/testing without backend
 * Set USE_MOCK_API=true in .env to enable
 */

import { LoginCredentials, RegisterData, AuthResponse, User } from '../types';

const MOCK_TOKEN = 'mock-jwt-token-12345';

const MOCK_USERS: Record<string, { password: string; user: User }> = {
  'testuser': {
    password: 'password123',
    user: {
      id: 1,
      username: 'testuser',
      email: 'test@example.com',
      full_name: 'Test User',
      role: 'student',
      is_active: true,
    },
  },
  'teacher': {
    password: 'teacher123',
    user: {
      id: 2,
      username: 'teacher',
      email: 'teacher@example.com',
      full_name: 'Teacher User',
      role: 'teacher',
      is_active: true,
    },
  },
};

export const mockLogin = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));

  const userRecord = MOCK_USERS[credentials.username];
  
  if (!userRecord || userRecord.password !== credentials.password) {
    throw new Error('Invalid username or password');
  }

  return {
    access_token: MOCK_TOKEN,
    token_type: 'bearer',
  };
};

export const mockRegister = async (data: RegisterData): Promise<AuthResponse> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));

  return {
    access_token: MOCK_TOKEN,
    token_type: 'bearer',
  };
};

export const mockGetCurrentUser = async (): Promise<User> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));

  // Return first user for mock
  return MOCK_USERS['testuser'].user;
};

export const mockLogout = async (): Promise<void> => {
  await new Promise(resolve => setTimeout(resolve, 200));
};
