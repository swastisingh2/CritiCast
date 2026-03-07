import { Platform, TextStyle } from 'react-native';

const fontFamily = Platform.select({
  ios: 'System',
  android: 'Roboto',
  default: 'System',
});

export const typography = {
  largeTitle: {
    fontSize: 28,
    fontWeight: '700' as const,
    color: '#FFFFFF',
    fontFamily,
  },
  title1: {
    fontSize: 22,
    fontWeight: '700' as const,
    color: '#FFFFFF',
    fontFamily,
  },
  title2: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: '#FFFFFF',
    fontFamily,
  },
  title3: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#FFFFFF',
    fontFamily,
  },
  body: {
    fontSize: 15,
    fontWeight: '400' as const,
    color: '#FFFFFF',
    fontFamily,
    lineHeight: 22,
  },
  bodySecondary: {
    fontSize: 14,
    fontWeight: '400' as const,
    color: '#BBBBBB',
    fontFamily,
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    fontWeight: '400' as const,
    color: '#BBBBBB',
    fontFamily,
  },
  button: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#FFFFFF',
    fontFamily,
  },
} as const satisfies Record<string, TextStyle>;
