import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { Settings } from '../domain/types';
import { getColors, type ColorPalette, type ThemeMode } from '../theme';
import {
  DEFAULT_SETTINGS,
  loadSettings,
  saveSettings,
} from '../storage/settingsRepo';

type SettingsContextValue = {
  settings: Settings;
  ready: boolean;
  colors: ColorPalette;
  theme: ThemeMode;
  update: (patch: Partial<Settings>) => Promise<void>;
};

export function useThemeStyles<T>(factory: (colors: ColorPalette) => T): T {
  const { colors } = useSettings();
  return useMemo(() => factory(colors), [colors, factory]);
}

const SettingsContext = createContext<SettingsContextValue>({
  settings: DEFAULT_SETTINGS,
  ready: false,
  colors: getColors(DEFAULT_SETTINGS.theme),
  theme: DEFAULT_SETTINGS.theme,
  update: async () => {},
});

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    loadSettings()
      .then(loaded => {
        if (mounted) {
          setSettings(loaded);
        }
      })
      .finally(() => {
        if (mounted) {
          setReady(true);
        }
      });
    return () => {
      mounted = false;
    };
  }, []);

  const update = useCallback(async (patch: Partial<Settings>) => {
    const next = await saveSettings(patch);
    setSettings(next);
  }, []);

  const value = useMemo(
    () => ({
      settings,
      ready,
      colors: getColors(settings.theme),
      theme: settings.theme,
      update,
    }),
    [settings, ready, update],
  );

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings(): SettingsContextValue {
  return useContext(SettingsContext);
}
