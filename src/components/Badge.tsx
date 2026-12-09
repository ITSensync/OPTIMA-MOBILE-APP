import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { radius, spacing, type, type ColorPalette } from '../theme';
import { useSettings, useThemeStyles } from '../state/SettingsProvider';

type Variant = 'new' | 'old' | 'neutral' | 'danger' | 'accent';

type Props = {
  label: string;
  variant?: Variant;
};

export function Badge({ label, variant = 'neutral' }: Props) {
  const { colors } = useSettings();
  const styles = useThemeStyles(createStyles);
  const palette: Record<Variant, { bg: string; fg: string; border: string }> = {
    new: { bg: colors.newSoft, fg: colors.new, border: colors.new },
    old: { bg: colors.oldSoft, fg: colors.old, border: colors.old },
    neutral: { bg: colors.surfaceAlt, fg: colors.muted, border: colors.border },
    danger: { bg: colors.dangerSoft, fg: colors.danger, border: colors.danger },
    accent: { bg: colors.accentSoft, fg: colors.accent, border: colors.accent },
  };
  const p = palette[variant];
  return (
    <View
      style={[styles.base, { backgroundColor: p.bg, borderColor: p.border }]}
    >
      <Text style={[styles.text, { color: p.fg }]}>{label}</Text>
    </View>
  );
}

const createStyles = (_colors: ColorPalette) => StyleSheet.create({
  base: {
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 4,
    borderRadius: radius.pill,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  text: { ...type.tiny },
});
