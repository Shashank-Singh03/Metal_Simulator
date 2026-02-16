import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { HomeScreen, DetailScreen } from '../screens';
import { colors, fontSize, fontWeight } from '../constants';

export type RootStackParamList = {
    Home: undefined;
    Detail: { metalName: string };
};

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
    return (
        <Stack.Navigator
            initialRouteName="Home"
            screenOptions={{
                headerStyle: {
                    backgroundColor: colors.background,
                    elevation: 0,
                    shadowOpacity: 0,
                    borderBottomWidth: 0,
                },
                headerTintColor: colors.goldAccent,
                headerTitleStyle: {
                    color: colors.textPrimary,
                    fontSize: fontSize.lg,
                    fontWeight: fontWeight.semibold,
                },
                cardStyle: {
                    backgroundColor: colors.background,
                },
            }}>
            <Stack.Screen
                name="Home"
                component={HomeScreen}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="Detail"
                component={DetailScreen}
                options={({ route }) => ({
                    title: route.params.metalName,
                    headerBackTitle: 'Back',
                })}
            />
        </Stack.Navigator>
    );
};

export default AppNavigator;
