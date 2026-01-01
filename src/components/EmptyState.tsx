import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY, SPACING } from '../styles/theme';

interface EmptyStateProps {
    message?: string;
}

const EmptyState = memo(({ message = "No tasks for today. Plan ahead?" }: EmptyStateProps) => {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>{message}</Text>
        </View>
    );
});

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: SPACING.xl,
        minHeight: 200,
    },
    text: {
        ...TYPOGRAPHY.body,
        color: COLORS.textTertiary,
        textAlign: 'center',
    },
});

export default EmptyState;
