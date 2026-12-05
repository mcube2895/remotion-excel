// ====== GANTI DI SINI kalau nama akun / channel berubah ======
export const BRAND = {
  name: 'KalaDigital',
  handle: '@kaladigital.id',
  series: 'EXCEL TIPS',
};

export const C = {
  green: '#107C41',
  greenBright: '#21A366',
  greenSoft: '#DCFCE7',
  ink: '#0F172A',
  inkSoft: '#334155',
  muted: '#64748B',
  white: '#FFFFFF',
  line: '#E2E8F0',
  red: '#EF4444',
  redDark: '#B91C1C',
  redSoft: '#FEE2E2',
  yellow: '#FACC15',
  yellowSoft: '#FEF9C3',
  blue: '#3B82F6',
  pink: '#EC4899',
  purple: '#8B5CF6',
  orange: '#F97316',
  cyan: '#06B6D4',
};

export const TONES: Record<string, {bg: string; fg: string; solid: string}> = {
  blue: {bg: '#DBEAFE', fg: '#1D4ED8', solid: '#3B82F6'},
  green: {bg: '#DCFCE7', fg: '#15803D', solid: '#22C55E'},
  yellow: {bg: '#FEF9C3', fg: '#A16207', solid: '#EAB308'},
  pink: {bg: '#FCE7F3', fg: '#BE185D', solid: '#EC4899'},
  purple: {bg: '#EDE9FE', fg: '#6D28D9', solid: '#8B5CF6'},
  red: {bg: '#FEE2E2', fg: '#B91C1C', solid: '#EF4444'},
};

export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const TRANSITION = 14;

export const FONT = "'Plus Jakarta Sans', 'Inter', 'Segoe UI', sans-serif";
export const MONO = "'JetBrains Mono', 'Consolas', monospace";

// Area konten aman (tidak ketutup tombol TikTok/Reels kanan & karakter kiri bawah)
export const SAFE = {top: 240, left: 56, right: 116, bottom: 800};
