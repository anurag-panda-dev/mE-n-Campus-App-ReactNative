/**
 * Color palette following the Figma design
 * Adjust these values based on your actual Figma design tokens
 */
export const colors = {
  // Primary colors
  primary: '#4A90E2', // Adjust to match Figma
  primaryDark: '#357ABD',
  primaryLight: '#7FB3E8',

  // Secondary colors
  secondary: '#50C878',
  secondaryDark: '#3DA860',
  secondaryLight: '#7DD699',

  // Neutral colors
  background: '#F5F7FA',
  surface: '#FFFFFF',
  text: {
    primary: '#1A1A1A',
    secondary: '#666666',
    disabled: '#999999',
    inverse: '#FFFFFF',
  },

  // Status colors
  success: '#4CAF50',
  error: '#F44336',
  warning: '#FF9800',
  info: '#2196F3',

  // UI elements
  border: '#E0E0E0',
  divider: '#EEEEEE',
  shadow: '#000000',

  // Overlay
  overlay: 'rgba(0, 0, 0, 0.5)',
} as const;

export type Colors = typeof colors;
