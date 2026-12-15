import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { addMonthsIso } from '../domain/status';
import { Dictionary } from '../i18n/strings';
import { colors } from '../theme';

export function MonthQuickPick({
  baseDate,
  selected,
  onSelect,
  t,
}: {
  baseDate: string;
  selected: string;
  onSelect: (iso: string) => void;
  t: Dictionary;
}) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.hint}>{t.monthQuickHint}</Text>
      {[
        [1, 3, 6],
        [12, 18, 24],
      ].map((row) => (
      <View key={row[0]} style={styles.row}>
        {row.map((months) => {
          const iso = addMonthsIso(baseDate, months);
          const on = iso === selected;
          return (
            <Pressable
              key={months}
              onPress={() => onSelect(iso)}
              style={[styles.chip, on && styles.chipOn]}
              accessibilityRole="button"
              accessibilityLabel={t.monthQuickA11y.replace('{n}', String(months))}
            >
              <Text style={[styles.chipText, on && styles.chipTextOn]} numberOfLines={1}>
                {t.monthQuick.replace('{n}', String(months))}
              </Text>
            </Pressable>
          );
        })}
      </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: 8, gap: 6 },
  hint: { fontSize: 12, color: colors.muted },
  row: { flexDirection: 'row', gap: 4 },
  chip: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 0,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
  },
  chipOn: { borderColor: colors.text, backgroundColor: '#E8E6E0' },
  chipText: { fontSize: 12, fontWeight: '500', color: colors.muted },
  chipTextOn: { color: colors.text, fontWeight: '600' },
});
