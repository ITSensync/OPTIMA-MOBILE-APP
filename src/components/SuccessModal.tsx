import React from 'react';
import { Modal, StyleSheet, Text, View } from 'react-native';

import { Badge } from './Badge';
import { Button } from './Button';
import { Card } from './Card';
import { KeyValueRow } from './KeyValueRow';
import { spacing, type, type ColorPalette } from '../theme';
import { useThemeStyles } from '../state/SettingsProvider';

export type SuccessModalDetail = {
  label: string;
  value: string;
};

type Props = {
  visible: boolean;
  title: string;
  message?: string;
  statusLabel?: string;
  details?: SuccessModalDetail[];
  onClose: () => void;
};

export function SuccessModal({
  visible,
  title,
  message,
  statusLabel,
  details = [],
  onClose,
}: Props) {
  const styles = useThemeStyles(createStyles);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <Card style={styles.card}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>{title}</Text>
            {statusLabel ? <Badge label={statusLabel} variant="new" /> : null}
          </View>
          {message ? <Text style={styles.message}>{message}</Text> : null}
          {details.length > 0 ? (
            <View style={styles.details}>
              {details.map(detail => (
                <KeyValueRow
                  key={detail.label}
                  label={detail.label}
                  value={detail.value}
                />
              ))}
            </View>
          ) : null}
          <Button label="Tutup" onPress={onClose} style={styles.button} />
        </Card>
      </View>
    </Modal>
  );
}

const createStyles = (colors: ColorPalette) =>
  StyleSheet.create({
    backdrop: {
      flex: 1,
      justifyContent: 'center',
      backgroundColor: 'rgba(0,0,0,0.72)',
      padding: spacing.lg,
    },
    card: { maxHeight: '85%' },
    headerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: spacing.sm,
    },
    title: { ...type.h2, color: colors.new, flex: 1 },
    message: {
      ...type.small,
      color: colors.text,
      marginTop: spacing.sm,
      lineHeight: 20,
    },
    details: {
      marginTop: spacing.md,
      borderTopWidth: 1,
      borderTopColor: colors.border,
      paddingTop: spacing.sm,
    },
    button: { marginTop: spacing.lg },
  });
