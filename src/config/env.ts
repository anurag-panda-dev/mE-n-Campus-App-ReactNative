import Constants from 'expo-constants';

interface AppConfig {
  apiUrl: string;
  environment: string;
  useMockApi: boolean;
}

/**
 * Centralized environment configuration
 * Fallback to Constants.expoConfig.extra for production builds
 */
const config: AppConfig = {
  apiUrl: Constants.expoConfig?.extra?.apiUrl || 'http://localhost:8000/api',
  environment: __DEV__ ? 'development' : 'production',
  // Enable mock API for development - set to false when backend is ready
  useMockApi: true,
};

console.log('App Config:', config);

export default config;
