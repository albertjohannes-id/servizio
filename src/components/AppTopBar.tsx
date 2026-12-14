import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { LanguageBadge, toggleLanguage } from './LanguageBadge';
import { dictionaries } from '../i18n/strings';
import { APP_VERSION } from '../version';
import { colors } from '../theme';

const logo = require('../../assets/icon.png');

export function AppTopBar({
  language,
  onLanguage,
  onWhatsNew,
}: {
  language: 'en' | 'id';
  onLanguage: (language: 'en' | 'id') => void;
  onWhatsNew: () => void;
}) {
  const t = dictionaries[language];
  return (
    <View style={styles.bar}>
      <View style={styles.brand}>
        <Image source={logo} style={styles.icon} accessibilityIgnoresInvertColors />
        <Text style={styles.brandText}>{t.appName}</Text>
      </View>
      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t.whatsNew}
          onPress={onWhatsNew}
          hitSlop={8}
          style={styles.versionHit}
        >
          <Text style={styles.version}>v{APP_VERSION}</Text>
        </Pressable>
        <LanguageBadge language={language} onPress={() => onLanguage(toggleLanguage(language))} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: 60,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
    backgroundColor: colors.bg,
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 44 },
  icon: { width: 32, height: 32, borderRadius: 8 },
  brandText: { fontSize: 18, fontWeight: '500', color: colors.text, letterSpacing: -0.4 },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  versionHit: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 4 },
  version: { fontSize: 13, fontWeight: '600', color: colors.muted },
});
