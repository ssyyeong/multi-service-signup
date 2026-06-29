import type { ThemeVariant } from '../config/types';

export interface ThemeTokens {
  primary: string;
  primaryHover: string;
  primaryLight: string;
  primaryBorder: string;
  primaryText: string;
}

export const themeMap: Record<ThemeVariant, ThemeTokens> = {
  purple: {
    primary: '#7C3AED',
    primaryHover: '#6D28D9',
    primaryLight: '#F5F3FF',
    primaryBorder: '#DDD6FE',
    primaryText: '#5B21B6',
  },
  green: {
    primary: '#059669',
    primaryHover: '#047857',
    primaryLight: '#ECFDF5',
    primaryBorder: '#A7F3D0',
    primaryText: '#065F46',
  },
  orange: {
    primary: '#EA580C',
    primaryHover: '#C2410C',
    primaryLight: '#FFF7ED',
    primaryBorder: '#FED7AA',
    primaryText: '#9A3412',
  },
};

// styled-components ThemeProvider에 넘길 타입
export interface AppTheme extends ThemeTokens {}
