import React from 'react';
import {
  ActivityIndicator,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppNavigator } from './src/navigation/AppNavigator';
import { SettingsProvider, useSettings } from './src/state/SettingsProvider';

function AppContent() {
  const { ready, colors: palette, theme } = useSettings();

  return (
    <>
      <StatusBar
        barStyle={theme === 'dark' ? 'light-content' : 'dark-content'}
      />
      {ready ? (
        <AppNavigator />
      ) : (
        <View style={[styles.loading, { backgroundColor: palette.bg }]}>
          <ActivityIndicator color={palette.accent} size="large" />
        </View>
      )}
    </>
  );
}

function App() {
  return (
    <SafeAreaProvider>
      <SettingsProvider>
        <AppContent />
      </SettingsProvider>
    </SafeAreaProvider>
  );
}

export default App;

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
