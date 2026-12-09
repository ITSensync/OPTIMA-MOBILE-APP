import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { radius, spacing, type, type ColorPalette } from '../theme';
import { useSettings, useThemeStyles } from '../state/SettingsProvider';

type Props = {
  label: string;
  value: string | number;
  hint?: string;
  accent?: string;
};

export function StatTile({ label, value, hint, accent }: Props) {
  const { colors } = useSettings();
  const styles = useThemeStyles(createStyles);
  const valueColor = accent ?? colors.text;
  return (
    <View style={styles.tile}>
      <Text style={styles.label}>{label}</Text>
        <Text style={[styles.value, { color: valueColor }]} numberOfLines={1}>
        {value}
      </Text>
      {hint ? (
        <Text style={styles.hint} numberOfLines={1}>
          {hint}
        </Text>
      ) : null}
    </View>
  );
}

export function StatRow({ children }: { children: React.ReactNode }) {
  const styles = useThemeStyles(createStyles);
  return <View style={styles.row}>{children}</View>;
}

const createStyles = (colors: ColorPalette) => StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.sm },
  tile: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
  },
  label: { ...type.tiny, color: colors.muted, textTransform: 'uppercase' },
  value: { fontSize: 22, fontWeight: '800', marginTop: 2 },
  hint: { ...type.tiny, color: colors.faint, marginTop: 2 },
});
