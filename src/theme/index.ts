import { colors } from './colors';
import { typography } from './typography';
import { spacing, borderRadius, shadows } from './spacing';

/**
 * Complete theme object
 * Import this for comprehensive theme access
 */
export const theme = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
} as const;

export type Theme = typeof theme;

export { colors, typography, spacing, borderRadius, shadows };
