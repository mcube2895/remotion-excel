export const COLORS = {
  // KalaDigital official brand palette
  primary: '#0F4C5C',
  primaryDark: '#072A33',
  primaryDeep: '#041C23',
  primaryLight: '#176B82',
  accent: '#E3A008',
  accentBright: '#FACC15',
  accentSoft: '#FEF3C7',
  neutralDark: '#1E293B',
  neutralMuted: '#64748B',
  neutralLight: '#F8FAFC',
  white: '#FFFFFF',
  // Semantic finance UI colors
  emerald: '#10B981',
  emeraldSoft: '#D1FAE5',
  danger: '#EF4444',
  dangerSoft: '#FEE2E2',
  yellowInput: '#FEF9C3',
  yellowBorder: '#EAB308',
} as const;

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const VIDEO1_DURATION_SECONDS = 76;
export const VIDEO1_DURATION_FRAMES = VIDEO1_DURATION_SECONDS * VIDEO_FPS; // 2280 frames

export const FONT_FAMILY =
  "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
