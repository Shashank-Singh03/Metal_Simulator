import React, { useCallback, useEffect, useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';

import { PriceLoader, ErrorView } from '../components';
import { fetchMetalDetail, MetalData } from '../services';
import {
    colors,
    borderRadius,
    fontSize,
    fontWeight,
    spacing,
} from '../constants';
import { RootStackParamList } from '../navigation';

type DetailRouteProp = RouteProp<RootStackParamList, 'Detail'>;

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
 * Returns formatted date/time string.
 */
function formatDateTime(): string {
    const now = new Date();
    return now.toLocaleString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
    });
}

const DetailScreen: React.FC = () => {
    const route = useRoute<DetailRouteProp>();
    const { metalName } = route.params;

    const [metal, setMetal] = useState<MetalData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const loadDetail = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await fetchMetalDetail(metalName);
            setMetal(data);
        } catch (err: any) {
            setError(err.message || 'Failed to load metal details.');
        } finally {
            setLoading(false);
        }
    }, [metalName]);

    useEffect(() => {
        loadDetail();
    }, [loadDetail]);

    const icon = METAL_ICONS[metalName] || '🔷';

    if (loading) {
        return (
            <SafeAreaView style={styles.container}>
                <StatusBar
                    barStyle="light-content"
                    backgroundColor={colors.background}
                />
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <View style={styles.header}>
                        <Text style={styles.icon}>{icon}</Text>
                        <Text style={styles.metalName}>{metalName}</Text>
                    </View>
                    <PriceLoader />
                    <PriceLoader />
                </ScrollView>
            </SafeAreaView>
        );
    }

    if (error) {
        return (
            <SafeAreaView style={styles.container}>
                <StatusBar
                    barStyle="light-content"
                    backgroundColor={colors.background}
                />
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <View style={styles.header}>
                        <Text style={styles.icon}>{icon}</Text>
                        <Text style={styles.metalName}>{metalName}</Text>
                    </View>
                    <ErrorView message={error} onRetry={loadDetail} />
                </ScrollView>
            </SafeAreaView>
        );
    }

    if (!metal) {
        return null;
    }

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={colors.background} />
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.icon}>{icon}</Text>
                    <Text style={styles.metalName}>{metalName}</Text>
                    <Text style={styles.subtitle}>24K Price per Troy Ounce</Text>
                </View>

                {/* Current Price Hero */}
                <View style={styles.priceCard}>
                    <Text style={styles.priceLabel}>CURRENT PRICE</Text>
                    <Text style={styles.heroPrice}>{formatPrice(metal.price)}</Text>
                    <Text style={styles.priceCurrency}>USD</Text>
                </View>

                {/* Market Data */}
                <View style={styles.marketDataContainer}>
                    <View style={styles.dataRow}>
                        <View style={styles.dataItem}>
                            <Text style={styles.dataLabel}>PREVIOUS OPEN</Text>
                            <Text style={styles.dataValue}>
                                {formatPrice(metal.previousOpen)}
                            </Text>
                        </View>
                        <View style={styles.dataItemRight}>
                            <Text style={styles.dataLabel}>PREVIOUS CLOSE</Text>
                            <Text style={styles.dataValue}>
                                {formatPrice(metal.previousClose)}
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Date & Time */}
                <View style={styles.timestampCard}>
                    <Text style={styles.timestampLabel}>LAST UPDATED</Text>
                    <Text style={styles.timestampValue}>{formatDateTime()}</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    scrollContent: {
        padding: spacing.lg,
        paddingBottom: spacing.xxl,
    },
    header: {
        alignItems: 'center',
        marginBottom: spacing.xl,
        paddingTop: spacing.md,
    },
    icon: {
        fontSize: 48,
        marginBottom: spacing.sm,
    },
    metalName: {
        color: colors.textPrimary,
        fontSize: fontSize.xxl,
        fontWeight: fontWeight.bold,
        marginBottom: spacing.xs,
    },
    subtitle: {
        color: colors.textMuted,
        fontSize: fontSize.sm,
        fontWeight: fontWeight.medium,
        textTransform: 'uppercase',
        letterSpacing: 1.5,
    },
    priceCard: {
        backgroundColor: colors.surface,
        borderRadius: borderRadius.xl,
        padding: spacing.xl,
        alignItems: 'center',
        marginBottom: spacing.lg,
        borderWidth: 1,
        borderColor: colors.goldAccent + '40',
    },
    priceLabel: {
        color: colors.textMuted,
        fontSize: fontSize.xs,
        fontWeight: fontWeight.semibold,
        letterSpacing: 2,
        marginBottom: spacing.sm,
    },
    heroPrice: {
        color: colors.goldAccent,
        fontSize: fontSize.hero,
        fontWeight: fontWeight.bold,
        marginBottom: spacing.xs,
    },
    priceCurrency: {
        color: colors.textMuted,
        fontSize: fontSize.sm,
        fontWeight: fontWeight.medium,
        letterSpacing: 3,
    },
    marketDataContainer: {
        backgroundColor: colors.surface,
        borderRadius: borderRadius.lg,
        padding: spacing.lg,
        marginBottom: spacing.lg,
    },
    dataRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    dataItem: {
        flex: 1,
    },
    dataItemRight: {
        flex: 1,
        alignItems: 'flex-end',
    },
    dataLabel: {
        color: colors.textMuted,
        fontSize: fontSize.xs,
        fontWeight: fontWeight.semibold,
        letterSpacing: 1.5,
        marginBottom: spacing.sm,
    },
    dataValue: {
        color: colors.textPrimary,
        fontSize: fontSize.xl,
        fontWeight: fontWeight.bold,
    },
    timestampCard: {
        backgroundColor: colors.surface,
        borderRadius: borderRadius.lg,
        padding: spacing.lg,
        alignItems: 'center',
    },
    timestampLabel: {
        color: colors.textMuted,
        fontSize: fontSize.xs,
        fontWeight: fontWeight.semibold,
        letterSpacing: 1.5,
        marginBottom: spacing.sm,
    },
    timestampValue: {
        color: colors.textSecondary,
        fontSize: fontSize.md,
        fontWeight: fontWeight.medium,
        textAlign: 'center',
    },
});

export default DetailScreen;
