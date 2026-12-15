import React from 'react';
import { Linking, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import * as Sharing from 'expo-sharing';
import { resolveDisplayUri } from '../data/photoSync';
import { isPdfMedia } from '../data/photoUri';
import { colors, spacing } from '../theme';
import { TappablePhoto } from './TappablePhoto';

async function openPdf(uri: string) {
  const display = (await resolveDisplayUri(uri)) || uri;
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    window.open(display, '_blank', 'noopener,noreferrer');
    return;
  }
  try {
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(display, { mimeType: 'application/pdf', UTI: 'com.adobe.pdf' });
      return;
    }
  } catch {
    // Fall through to a plain open.
  }
  await Linking.openURL(display);
}

export function MediaField({
  title,
  hint,
  uri,
  contentType,
  allowCamera,
  readOnly,
  photoLabel,
  pdfLabel,
  cameraLabel,
  openPdfLabel,
  removeLabel,
  onPhoto,
  onPdf,
  onCamera,
  onClear,
}: {
  title: string;
  hint: string;
  uri: string | null;
  contentType?: string | null;
  allowCamera?: boolean;
  readOnly?: boolean;
  photoLabel: string;
  pdfLabel: string;
  cameraLabel: string;
  openPdfLabel: string;
  removeLabel: string;
  onPhoto: () => void;
  onPdf: () => void;
  onCamera?: () => void;
  onClear: () => void;
}) {
  const pdf = isPdfMedia(uri, contentType);

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.hint}>{hint}</Text>
      {readOnly ? null : (
        <View style={styles.actions}>
          <Pressable onPress={onPhoto} style={styles.chip} accessibilityRole="button">
            <Text style={styles.chipText}>{photoLabel}</Text>
          </Pressable>
          <Pressable onPress={onPdf} style={styles.chip} accessibilityRole="button">
            <Text style={styles.chipText}>{pdfLabel}</Text>
          </Pressable>
          {allowCamera && onCamera ? (
            <Pressable onPress={onCamera} style={styles.chip} accessibilityRole="button">
              <Text style={styles.chipText}>{cameraLabel}</Text>
            </Pressable>
          ) : null}
        </View>
      )}
      {uri && pdf ? (
        <Pressable onPress={() => void openPdf(uri)} style={styles.pdf} accessibilityRole="button">
          <Text style={styles.pdfMark}>PDF</Text>
          <Text style={styles.pdfOpen}>{openPdfLabel}</Text>
        </Pressable>
      ) : null}
      {uri && !pdf ? <TappablePhoto uri={uri} accessibilityLabel={title} /> : null}
      {uri && !readOnly ? (
        <Pressable onPress={onClear} accessibilityRole="button">
          <Text style={styles.remove}>{removeLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: spacing.md,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
    gap: 8,
  },
  title: { fontSize: 15, fontWeight: '600', color: colors.text },
  hint: { fontSize: 13, color: colors.muted, lineHeight: 18 },
  actions: { flexDirection: 'row', gap: 8 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.bg,
  },
  chipText: { fontSize: 13, fontWeight: '600', color: colors.text },
  pdf: {
    minHeight: 72,
    borderRadius: 8,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  pdfMark: { fontSize: 13, fontWeight: '700', letterSpacing: 0.6, color: colors.text },
  pdfOpen: { fontSize: 12, color: colors.muted },
  remove: { fontSize: 13, color: colors.muted, textDecorationLine: 'underline' },
});
