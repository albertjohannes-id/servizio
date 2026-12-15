import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { TYPE_IMAGES } from '../data/typeImages';
import { PAINTS, bodiesFor, bodyLabel } from '../data/vehicleLooks';
import { AssetType } from '../domain/types';
import { Dictionary } from '../i18n/strings';
import { colors } from '../theme';
import { AssetGlyph } from './AssetGlyph';

export function LookPicker({
  type,
  bodyStyle,
  paint,
  onBody,
  onPaint,
  t,
}: {
  type: AssetType;
  bodyStyle: string | null;
  paint: string | null;
  onBody: (body: string) => void;
  onPaint: (hex: string | null) => void;
  t: Dictionary;
}) {
  const bodies = bodiesFor(type);
  if (!bodies.length) return null;

  return (
    <View style={styles.wrap}>
      <View style={styles.stage}>
        <AssetGlyph type={type} bodyStyle={bodyStyle} paint={paint} size={120} />
      </View>

      <Text style={styles.label}>{t.shape}</Text>
      <View style={styles.row}>
        {bodies.map((body) => {
          const on = (bodyStyle || bodies[0]) === body;
          return (
            <Pressable
              key={body}
              onPress={() => onBody(body)}
              style={[styles.chip, on && styles.chipOn]}
              accessibilityRole="button"
              accessibilityState={{ selected: on }}
            >
              <Text style={[styles.chipText, on && styles.chipTextOn]} numberOfLines={1}>
                {bodyLabel(body, t)}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.label}>{t.paint}</Text>
      <View style={styles.row}>
        <Pressable
          onPress={() => onPaint(null)}
          accessibilityRole="button"
          accessibilityLabel={t.paintOriginal}
          accessibilityState={{ selected: !paint }}
          style={[styles.ring, !paint && styles.ringOn]}
        >
          <Image source={TYPE_IMAGES[type]} style={styles.original} resizeMode="contain" />
        </Pressable>
        {PAINTS.map((swatch) => {
          const on = paint === swatch.hex;
          return (
            <Pressable
              key={swatch.id}
              onPress={() => onPaint(swatch.hex)}
              accessibilityRole="button"
              accessibilityLabel={swatch.id}
              accessibilityState={{ selected: on }}
              style={[styles.ring, on && styles.ringOn]}
            >
              <View style={[styles.dot, { backgroundColor: swatch.hex }]} />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: 12, gap: 8 },
  stage: {
    height: 148,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: '#E7E2D8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { marginTop: 4, fontSize: 12, color: colors.muted },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
  },
  chipOn: { borderColor: colors.text, backgroundColor: '#E8E6E0' },
  chipText: { fontSize: 13, fontWeight: '500', color: colors.muted },
  chipTextOn: { color: colors.text, fontWeight: '600' },
  ring: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  ringOn: { borderWidth: 2, borderColor: colors.text },
  dot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: 'rgba(28,26,23,0.18)',
  },
  original: { width: 22, height: 22 },
});
