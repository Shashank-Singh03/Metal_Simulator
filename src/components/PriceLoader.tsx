import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { colors, borderRadius, spacing } from '../constants/theme';

interface PriceLoaderProps {
    style?: object;
}

const PriceLoader: React.FC<PriceLoaderProps> = ({ style }) => {
    const opacity = useRef(new Animated.Value(0.3)).current;

    useEffect(() => {
        const animation = Animated.loop(
            Animated.sequence([
                Animated.timing(opacity, {
                    toValue: 1,
                    duration: 800,
                    useNativeDriver: true,
                }),
                Animated.timing(opacity, {
                    toValue: 0.3,
                    duration: 800,
                    useNativeDriver: true,
                }),
            ]),
        );
        animation.start();
        return () => animation.stop();
    }, [opacity]);

    return (
        <View style={[styles.container, style]}>
            <Animated.View style={[styles.titleBar, { opacity }]} />
            <Animated.View style={[styles.priceLine, { opacity }]} />
            <Animated.View style={[styles.timestampLine, { opacity }]} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.surface,
        borderRadius: borderRadius.lg,
        padding: spacing.lg,
        marginBottom: spacing.md,
        borderLeftWidth: 4,
        borderLeftColor: colors.border,
    },
    titleBar: {
        width: '45%',
        height: 18,
        backgroundColor: colors.shimmerHighlight,
        borderRadius: borderRadius.sm,
        marginBottom: spacing.md,
    },
    priceLine: {
        width: '60%',
        height: 28,
        backgroundColor: colors.shimmerHighlight,
        borderRadius: borderRadius.sm,
        marginBottom: spacing.sm,
    },
    timestampLine: {
        width: '35%',
        height: 12,
        backgroundColor: colors.shimmerHighlight,
        borderRadius: borderRadius.sm,
    },
});

export default PriceLoader;
