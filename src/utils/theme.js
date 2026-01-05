/**
 * Design System Theme Configuration
 * Modern Minimalist E-commerce Platform
 */

export const colors = {
  white: '#FFFFFF',
  cream: {
    DEFAULT: '#FAF9F6',
    dark: '#F5F5DC',
  },
  ash: {
    DEFAULT: '#B2BEB5',
    dark: '#8A8A8A',
    text: '#6B6B6B',
  },
  orange: {
    DEFAULT: '#FF6B35',
    hover: '#FF8C42',
    light: '#FFB8A3',
  },
};

export const spacing = {
  xs: '0.25rem',    // 4px
  sm: '0.5rem',     // 8px
  md: '1rem',       // 16px
  lg: '1.5rem',     // 24px
  xl: '2rem',       // 32px
  '2xl': '3rem',    // 48px
  '3xl': '4rem',    // 64px
  '4xl': '6rem',    // 96px
};

export const typography = {
  fontFamily: {
    primary: 'Inter, system-ui, -apple-system, sans-serif',
  },
  fontSize: {
    xs: '0.75rem',      // 12px
    sm: '0.875rem',     // 14px
    base: '1rem',       // 16px
    lg: '1.125rem',     // 18px
    xl: '1.25rem',      // 20px
    '2xl': '1.5rem',    // 24px
    '3xl': '1.875rem',  // 30px
    '4xl': '2.25rem',   // 36px
    '5xl': '3rem',      // 48px
    '6xl': '3.75rem',   // 60px
  },
  fontWeight: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
};

export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
};

export const transitions = {
  fast: '150ms ease-in-out',
  base: '200ms ease-in-out',
  slow: '300ms ease-in-out',
};

export const shadows = {
  soft: '0 2px 15px rgba(0, 0, 0, 0.08)',
  card: '0 4px 20px rgba(0, 0, 0, 0.1)',
  hover: '0 8px 30px rgba(0, 0, 0, 0.12)',
};

export const borderRadius = {
  sm: '4px',
  base: '8px',
  lg: '12px',
  xl: '16px',
  full: '9999px',
};

// Component-specific styles
export const componentStyles = {
  button: {
    primary: 'bg-orange text-white hover:bg-orange-hover',
    secondary: 'bg-cream text-ash-text hover:bg-cream-dark',
    outline: 'border-2 border-orange text-orange hover:bg-orange hover:text-white',
    ghost: 'text-ash-text hover:bg-cream',
  },
  input: {
    base: 'border border-[#B2BEB5]/30 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#FF6B35]',
  },
  card: {
    base: 'bg-white rounded-card shadow-soft hover:shadow-hover transition-shadow',
  },
};

export default {
  colors,
  spacing,
  typography,
  breakpoints,
  transitions,
  shadows,
  borderRadius,
  componentStyles,
};
