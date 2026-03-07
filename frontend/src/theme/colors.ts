/**
 * CritiCast design system – cinematic dark theme
 */
export const colors = {
  background: '#0F0F0F',
  card: '#1E1E1E',
  primary: '#FF3D00',
  primaryMuted: 'rgba(255, 61, 0, 0.2)',
  rating: '#FFD54F',
  secondaryText: '#BBBBBB',
  primaryText: '#FFFFFF',
  border: '#2A2A2A',
  positive: '#4CAF50',
  neutral: '#FFC107',
  negative: '#F44336',
  spoilerBg: '#2A2520',
  placeholder: '#555555',
} as const;

export type Colors = typeof colors;
