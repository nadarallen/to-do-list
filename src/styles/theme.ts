import { TextStyle, ViewStyle } from 'react-native';

export const COLORS = {
    background: '#FFFFFF',
    textPrimary: '#000000',
    textSecondary: '#8E8E93',
    textTertiary: '#C7C7CC',
    border: '#E5E5EA',
    error: '#FF3B30',
    success: '#34C759',

    // Priority Colors (referencing types, but kept here for strict theme usage)
    priorityHigh: '#FF3B30',
    priorityMedium: '#FF9500',
    priorityLow: '#34C759',

    // Interaction
    pressed: '#F2F2F7',
};

export const SPACING = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
};

export const TYPOGRAPHY = {
    h1: {
        fontSize: 32,
        fontWeight: '700' as TextStyle['fontWeight'],
        letterSpacing: -0.5,
        color: COLORS.textPrimary,
    },
    h2: {
        fontSize: 24,
        fontWeight: '600' as TextStyle['fontWeight'],
        letterSpacing: -0.3,
        color: COLORS.textPrimary,
    },
    body: {
        fontSize: 16,
        lineHeight: 24,
        color: COLORS.textPrimary,
    },
    caption: {
        fontSize: 13,
        color: COLORS.textSecondary,
    },
    monospace: {
        fontFamily: 'Courier',
    },
};

export const LAYOUT: Record<string, ViewStyle> = {
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    center: {
        justifyContent: 'center',
        alignItems: 'center',
    },
};
