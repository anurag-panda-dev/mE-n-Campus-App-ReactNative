import * as SecureStore from 'expo-secure-store';

/**
 * Secure storage wrapper using Expo SecureStore
 * Used for storing sensitive data like JWT tokens
 */

const STORAGE_KEYS = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
  USER_DATA: 'user_data',
} as const;

/**
 * Save access token securely
 */
export const saveAccessToken = async (token: string): Promise<void> => {
  try {
    // Ensure token is a string
    if (typeof token !== 'string' || !token) {
      throw new Error('Token must be a non-empty string');
    }
    await SecureStore.setItemAsync(STORAGE_KEYS.ACCESS_TOKEN, token);
  } catch (error) {
    console.error('Error saving access token:', error);
    throw error;
  }
};

/**
 * Get access token from secure storage
 */
export const getAccessToken = async (): Promise<string | null> => {
  try {
    return await SecureStore.getItemAsync(STORAGE_KEYS.ACCESS_TOKEN);
  } catch (error) {
    console.error('Error getting access token:', error);
    return null;
  }
};

/**
 * Remove access token from secure storage
 */
export const removeAccessToken = async (): Promise<void> => {
  try {
    await SecureStore.deleteItemAsync(STORAGE_KEYS.ACCESS_TOKEN);
  } catch (error) {
    console.error('Error removing access token:', error);
  }
};

/**
 * Save user data to secure storage
 */
export const saveUserData = async (userData: any): Promise<void> => {
  try {
    await SecureStore.setItemAsync(STORAGE_KEYS.USER_DATA, JSON.stringify(userData));
  } catch (error) {
    console.error('Error saving user data:', error);
    throw new Error('Failed to save user data');
  }
};

/**
 * Get user data from secure storage
 */
export const getUserData = async (): Promise<any | null> => {
  try {
    const data = await SecureStore.getItemAsync(STORAGE_KEYS.USER_DATA);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error getting user data:', error);
    return null;
  }
};

/**
 * Remove user data from secure storage
 */
export const removeUserData = async (): Promise<void> => {
  try {
    await SecureStore.deleteItemAsync(STORAGE_KEYS.USER_DATA);
  } catch (error) {
    console.error('Error removing user data:', error);
  }
};

/**
 * Clear all stored data (used on logout)
 */
export const clearStorage = async (): Promise<void> => {
  await Promise.all([
    removeAccessToken(),
    removeUserData(),
  ]);
};
