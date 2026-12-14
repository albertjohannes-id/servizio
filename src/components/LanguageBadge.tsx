import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { dictionaries } from '../i18n/strings';
import { colors } from '../theme';

export function LanguageBadge({
  language,
  onPress,
}: {
  language: 'en' | 'id';
  onPress?: () => void;
}) {
  const t = dictionaries[language];
  const label = language === 'en' ? 'EN' : 'ID';
  if (!onPress) {
    return (
      <View style={styles.badge}>
        <Text style={styles.text}>{label}</Text>
      </View>
    );
  }
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t.langBadgeA11y}
      onPress={onPress}
      hitSlop={6}
      style={({ pressed }) => [styles.badge, pressed && styles.pressed]}
    >
      <Text style={styles.text}>{label}</Text>
    </Pressable>
  );
}

export function toggleLanguage(language: 'en' | 'id'): 'en' | 'id' {
  return language === 'en' ? 'id' : 'en';
}

const styles = StyleSheet.create({
  badge: {
    minWidth: 40,
    height: 32,
    paddingHorizontal: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { backgroundColor: '#E7E2D8' },
  text: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.6,
    color: colors.text,
  },
});
