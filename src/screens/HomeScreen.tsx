import React, { useCallback, useEffect, useState } from 'react';
import {
    RefreshControl,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

import { MetalCard, PriceLoader, ErrorView } from '../components';
import { fetchAllMetals, MetalData } from '../services';
import { colors, fontSize, fontWeight, spacing } from '../constants';
import { RootStackParamList } from '../navigation';

type HomeNavProp = StackNavigationProp<RootStackParamList, 'Home'>;

const HomeScreen: React.FC = () => {
    const navigation = useNavigation<HomeNavProp>();
    const [metals, setMetals] = useState<MetalData[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [refreshing, setRefreshing] = useState(false);

    const loadData = useCallback(async (isRefresh = false) => {
        try {
            if (isRefresh) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }
            setError(null);
            const data = await fetchAllMetals();
            setMetals(data);
        } catch (err: any) {
            setError(err.message || 'Failed to load metal prices.');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        loadData();
    }, [loadData]);

    const handleRefresh = useCallback(() => {
        loadData(true);
    }, [loadData]);

    const handleCardPress = useCallback(
        (metal: MetalData) => {
            navigation.navigate('Detail', { metalName: metal.name });
        },
        [navigation],
    );

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={colors.background} />
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={handleRefresh}
                        tintColor={colors.goldAccent}
                        colors={[colors.goldAccent]}
                    />
                }>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.greeting}>Live Prices</Text>
                    <Text style={styles.title}>Metals Dashboard</Text>
                    <View style={styles.divider} />
                </View>

                {/* Content */}
                {loading ? (
                    <View>
                        {[1, 2, 3, 4].map(i => (
                            <PriceLoader key={i} />
                        ))}
                    </View>
                ) : error ? (
                    <ErrorView message={error} onRetry={() => loadData()} />
                ) : (
                    <View>
                        {metals.map(metal => (
                            <MetalCard
                                key={metal.name}
                                metal={metal}
                                onPress={() => handleCardPress(metal)}
                            />
                        ))}
                    </View>
                )}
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
        marginBottom: spacing.lg,
    },
    greeting: {
        color: colors.goldAccent,
        fontSize: fontSize.sm,
        fontWeight: fontWeight.semibold,
        textTransform: 'uppercase',
        letterSpacing: 2,
        marginBottom: spacing.xs,
    },
    title: {
        color: colors.textPrimary,
        fontSize: fontSize.xxl,
        fontWeight: fontWeight.bold,
        marginBottom: spacing.md,
    },
    divider: {
        height: 2,
        backgroundColor: colors.goldAccent,
        width: 48,
        borderRadius: 1,
    },
});

export default HomeScreen;
