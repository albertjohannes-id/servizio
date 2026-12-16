import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../theme';

export function FieldLabel({
  label,
  required,
  style,
}: {
  label: string;
  required?: boolean;
  style?: object;
}) {
  return (
    <View style={[styles.row, style]}>
      <Text style={styles.label}>{label}</Text>
      {required ? <Text style={styles.star}> *</Text> : null}
    </View>
  );
}

/** The sentence “fields marked * are required”, with the mark in the same red as the field. */
export function RequiredHint({ text, style }: { text: string; style?: object }) {
  const mark = text.indexOf('*');
  if (mark < 0) return <Text style={style}>{text}</Text>;
  return (
    <Text style={style}>
      {text.slice(0, mark)}
      <Text style={styles.star}>*</Text>
      {text.slice(mark + 1)}
    </Text>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    marginTop: spacing.md,
    marginBottom: 8,
    alignItems: 'center',
  },
  label: {
    fontSize: 12,
    color: colors.muted,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  star: {
    fontSize: 12,
    color: colors.danger,
    fontWeight: '700',
    letterSpacing: 0,
    textTransform: 'none',
  },
});
