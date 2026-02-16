import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MetalData } from '../services/metalsApi';
import { colors, borderRadius, fontSize, fontWeight, spacing } from '../constants/theme';

interface MetalCardProps {
    metal: MetalData;
    onPress: () => void;
}

const METAL_ICONS: Record<string, string> = {
    Gold: '🥇',
    Silver: '🥈',
    Platinum: '💎',
    Palladium: '⚡',
};

/**
 * Formats a number as USD currency string.
 */
function formatPrice(price: number): string {
    return `$${price.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;
}

/**
 * Formats an ISO timestamp to a human-readable string.
 */
function formatTimestamp(timestamp: string): string {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
    });
}

const MetalCard: React.FC<MetalCardProps> = ({ metal, onPress }) => {
    const icon = METAL_ICONS[metal.name] || '🔷';

    return (
        <Pressable
            style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
            onPress={onPress}>
            <View style={styles.header}>
                <View style={styles.nameRow}>
                    <Text style={styles.icon}>{icon}</Text>
                    <Text style={styles.name}>{metal.name}</Text>
                </View>
                <Text style={styles.chevron}>›</Text>
            </View>
            <Text style={styles.price}>{formatPrice(metal.price)}</Text>
            <Text style={styles.label}>24K Price per Troy Oz</Text>
            <Text style={styles.timestamp}>
                Updated {formatTimestamp(metal.timestamp)}
            </Text>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.surface,
        borderRadius: borderRadius.lg,
        padding: spacing.lg,
        marginBottom: spacing.md,
        borderLeftWidth: 4,
        borderLeftColor: colors.goldAccent,
    },
    cardPressed: {
        opacity: 0.85,
        backgroundColor: colors.surfaceLight,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.sm,
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    icon: {
        fontSize: 20,
        marginRight: spacing.sm,
    },
    name: {
        color: colors.textPrimary,
        fontSize: fontSize.lg,
        fontWeight: fontWeight.semibold,
    },
    chevron: {
        color: colors.goldAccent,
        fontSize: fontSize.xl,
        fontWeight: fontWeight.bold,
    },
    price: {
        color: colors.goldAccent,
        fontSize: fontSize.xxl,
        fontWeight: fontWeight.bold,
        marginBottom: spacing.xs,
    },
    label: {
        color: colors.textMuted,
        fontSize: fontSize.xs,
        fontWeight: fontWeight.medium,
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: spacing.sm,
    },
    timestamp: {
        color: colors.textSecondary,
        fontSize: fontSize.xs,
    },
});

export default MetalCard;
