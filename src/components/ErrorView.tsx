import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, borderRadius, fontSize, fontWeight, spacing } from '../constants/theme';

interface ErrorViewProps {
    message?: string;
    onRetry: () => void;
}

const ErrorView: React.FC<ErrorViewProps> = ({
    message = 'Something went wrong.',
    onRetry,
}) => {
    return (
        <View style={styles.container}>
            <Text style={styles.icon}>⚠️</Text>
            <Text style={styles.message}>{message}</Text>
            <TouchableOpacity
                style={styles.retryButton}
                onPress={onRetry}
                activeOpacity={0.8}>
                <Text style={styles.retryText}>Retry</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.errorBg,
        borderRadius: borderRadius.lg,
        padding: spacing.xl,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: spacing.md,
        borderWidth: 1,
        borderColor: colors.error + '33',
    },
    icon: {
        fontSize: 36,
        marginBottom: spacing.md,
    },
    message: {
        color: colors.textSecondary,
        fontSize: fontSize.md,
        textAlign: 'center',
        marginBottom: spacing.lg,
        lineHeight: 22,
    },
    retryButton: {
        backgroundColor: colors.goldAccent,
        paddingHorizontal: spacing.xl,
        paddingVertical: spacing.sm + 4,
        borderRadius: borderRadius.md,
    },
    retryText: {
        color: colors.background,
        fontSize: fontSize.md,
        fontWeight: fontWeight.bold,
    },
});

export default ErrorView;
