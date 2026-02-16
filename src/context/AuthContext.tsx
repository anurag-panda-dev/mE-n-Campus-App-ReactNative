import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { User, LoginCredentials, RegisterData } from '../types';
import * as authApi from '../api/endpoints/auth';
import * as userApi from '../api/endpoints/user';
import * as storage from '../services/storage';
import { getErrorMessage } from '../utils';

/**
 * Authentication Context
 * Manages global authentication state and provides auth methods
 */

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  /**
   * Initialize authentication state
   * Check if user is already logged in (token exists)
   */
  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = async () => {
    try {
      const token = await storage.getAccessToken();
      
      if (token) {
        // Token exists, fetch user data
        await loadUser();
      }
    } catch (error) {
      console.error('Auth initialization error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Load current user from API
   */
  const loadUser = async () => {
    try {
      const userData = await userApi.getCurrentUser();
      setUser(userData);
    } catch (error) {
      // If loading user fails, clear stored data
      await storage.clearStorage();
      setUser(null);
      throw error;
    }
  };

  /**
   * Login user
   */
  const login = async (credentials: LoginCredentials) => {
    try {
      setIsLoading(true);
      
      // Call login API
      const authResponse = await authApi.login(credentials);
      
      // Validate token exists and is a string
      if (!authResponse?.access_token || typeof authResponse.access_token !== 'string') {
        throw new Error('Invalid authentication response: missing or invalid token');
      }
      
      // Save token
      await storage.saveAccessToken(authResponse.access_token);
      
      // Load user data
      await loadUser();
    } catch (error) {
      await storage.clearStorage();
      setUser(null);
      throw new Error(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Register new user
   */
  const register = async (data: RegisterData) => {
    try {
      setIsLoading(true);
      
      // Call register API
      const authResponse = await authApi.register(data);
      
      // Validate token exists and is a string
      if (!authResponse?.access_token || typeof authResponse.access_token !== 'string') {
        throw new Error('Invalid authentication response: missing or invalid token');
      }
      
      // Save token
      await storage.saveAccessToken(authResponse.access_token);
      
      // Load user data
      await loadUser();
    } catch (error) {
      await storage.clearStorage();
      setUser(null);
      throw new Error(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Logout user
   */
  const logout = async () => {
    try {
      setIsLoading(true);
      
      // Call logout API (optional - best effort)
      await authApi.logout();
    } catch (error) {
      console.error('Logout API error:', error);
    } finally {
      // Clear local storage regardless of API response
      await storage.clearStorage();
      setUser(null);
      setIsLoading(false);
    }
  };

  /**
   * Refresh user data
   */
  const refreshUser = async () => {
    try {
      await loadUser();
    } catch (error) {
      console.error('Refresh user error:', error);
      throw error;
    }
  };

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/**
 * Hook to use auth context
 */
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  return context;
};
