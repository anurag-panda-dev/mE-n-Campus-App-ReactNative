import { AxiosError } from 'axios';
import { ApiError } from '../types';

/**
 * Extract error message from various error types
 */
export const getErrorMessage = (error: unknown): string => {
  if (typeof error === 'string') {
    return error;
  }

  if (error instanceof AxiosError) {
    // Handle FastAPI validation errors
    if (error.response?.data?.detail) {
      const detail = error.response.data.detail;
      
      // If detail is an array (validation errors)
      if (Array.isArray(detail)) {
        return detail.map((err: any) => err.msg).join(', ');
      }
      
      // If detail is a string
      if (typeof detail === 'string') {
        return detail;
      }
    }

    // Handle network errors
    if (error.message === 'Network Error') {
      return 'Network error. Please check your connection.';
    }

    // Handle timeout errors
    if (error.code === 'ECONNABORTED') {
      return 'Request timeout. Please try again.';
    }

    // Handle other HTTP errors
    if (error.response) {
      const status = error.response.status;
      
      switch (status) {
        case 400:
          return 'Invalid request. Please check your input.';
        case 401:
          return 'Unauthorized. Please login again.';
        case 403:
          return 'Access forbidden.';
        case 404:
          return 'Resource not found.';
        case 500:
          return 'Server error. Please try again later.';
        default:
          return `Error: ${status}`;
      }
    }

    return error.message || 'An unexpected error occurred';
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'An unexpected error occurred';
};

/**
 * Create a standardized API error object
 */
export const createApiError = (error: unknown): ApiError => {
  const message = getErrorMessage(error);
  
  let statusCode: number | undefined;
  
  if (error instanceof AxiosError && error.response) {
    statusCode = error.response.status;
  }

  return {
    message,
    statusCode,
  };
};

/**
 * Check if error is an authentication error
 */
export const isAuthError = (error: unknown): boolean => {
  if (error instanceof AxiosError && error.response) {
    return error.response.status === 401;
  }
  return false;
};
