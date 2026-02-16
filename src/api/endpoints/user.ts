import apiClient from '../client';
import { User } from '../../types';
import { mockGetCurrentUser } from '../mockApi';
import config from '../../config/env';

/**
 * User API endpoints
 */

/**
 * Get current authenticated user
 * GET /users/me
 */
export const getCurrentUser = async (): Promise<User> => {
  // Use mock API if enabled
  if (config.useMockApi) {
    console.log('Using mock API for getCurrentUser');
    return mockGetCurrentUser();
  }

  const response = await apiClient.get<User>('/users/me');
  return response.data;
};

/**
 * Update user profile
 * PUT /users/me
 */
export const updateUserProfile = async (data: Partial<User>): Promise<User> => {
  const response = await apiClient.put<User>('/users/me', data);
  return response.data;
};
