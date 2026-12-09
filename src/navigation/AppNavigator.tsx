import React from 'react';
import { StyleSheet, Text } from 'react-native';
import {
  DefaultTheme,
  DarkTheme,
  NavigationContainer,
  type Theme,
} from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { DiagnosticsScreen } from '../screens/DiagnosticsScreen';
import { PendingPlacementScreen } from '../screens/PendingPlacementScreen';
import { PlacementHistoryScreen } from '../screens/PlacementHistoryScreen';
import { PlacementSettingsScreen } from '../screens/PlacementSettingsScreen';
import { PlacementScreen } from '../screens/PlacementScreen';
import { RelocationScreen } from '../screens/RelocationScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { StocktakeScreen } from '../screens/StocktakeScreen';
import { TagDetailScreen } from '../screens/TagDetailScreen';
import { NotificationsScreen } from '../screens/NotificationsScreen';
import { useSettings } from '../state/SettingsProvider';
import { type ColorPalette, type ThemeMode } from '../theme';
import type { PlacementTabParamList, RootStackParamList } from './types';

const Tab = createBottomTabNavigator<PlacementTabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

const ICONS: Record<keyof PlacementTabParamList, string> = {
  Placement: '▣',
  Relocation: '↔',
  Stocktake: '✓',
  History: '≡',
  Settings: '⚙',
};

function navigationTheme(mode: ThemeMode, colors: ColorPalette): Theme {
  const base = mode === 'light' ? DefaultTheme : DarkTheme;
  return {
    ...base,
    colors: {
      ...base.colors,
      background: colors.bg,
      card: colors.surface,
      text: colors.text,
      border: colors.border,
      primary: colors.accent,
      notification: colors.danger,
    },
  };
}

function Tabs({ colors }: { colors: ColorPalette }) {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.faint,
        tabBarStyle: [
          styles.tabBar,
          {
            backgroundColor: colors.surface,
            borderTopColor: colors.border,
            height: 64 + insets.bottom,
            paddingBottom: Math.max(insets.bottom, 8),
          },
        ],
        tabBarLabelStyle: styles.tabLabel,
        tabBarIcon: ({ color }) => (
          <Text style={[styles.tabIcon, { color }]}>{ICONS[route.name]}</Text>
        ),
      })}
    >
      <Tab.Screen name="Placement" component={PlacementScreen} options={{ title: 'Placement' }} />
      <Tab.Screen name="Relocation" component={RelocationScreen} options={{ title: 'Relokasi' }} />
      <Tab.Screen name="Stocktake" component={StocktakeScreen} options={{ title: 'Opname' }} />
      <Tab.Screen name="History" component={PlacementHistoryScreen} options={{ title: 'Riwayat' }} />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ title: 'Pengaturan' }} />
    </Tab.Navigator>
  );
}

export function AppNavigator() {
  const { colors, theme: themeMode } = useSettings();
  const theme = navigationTheme(themeMode, colors);

  return (
    <NavigationContainer theme={theme}>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: colors.surface },
          headerTintColor: colors.text,
          headerTitleStyle: { color: colors.text },
          contentStyle: { backgroundColor: colors.bg },
        }}
      >
        <Stack.Screen name="Main" options={{ headerShown: false }}>
          {() => <Tabs colors={colors} />}
        </Stack.Screen>
        <Stack.Screen name="TagDetail" component={TagDetailScreen} options={{ title: 'Detail tag' }} />
        <Stack.Screen name="Diagnostics" component={DiagnosticsScreen} options={{ title: 'Diagnostics' }} />
        <Stack.Screen name="Notifications" component={NotificationsScreen} options={{ title: 'Notifikasi' }} />
        <Stack.Screen name="PendingPlacement" component={PendingPlacementScreen} options={{ title: 'Lengkapi placement' }} />
        <Stack.Screen name="PlacementSettings" component={PlacementSettingsScreen} options={{ title: 'Daftar penempatan' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 64,
    paddingTop: 6,
    paddingBottom: 8,
  },
  tabLabel: { fontSize: 11, fontWeight: '600' },
  tabIcon: { fontSize: 19 },
});
