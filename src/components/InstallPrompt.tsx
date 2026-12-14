import React, { useEffect, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { dictionaries } from '../i18n/strings';
import {
  dismissInstallPrompt,
  hasNativeInstallPrompt,
  installDismissed,
  installKind,
  InstallKind,
  isInstalledApp,
  promptNativeInstall,
  subscribeInstall,
} from '../pwa/register';
import { colors, spacing } from '../theme';
import { PrimaryButton } from './PrimaryButton';

type Language = 'en' | 'id';

function prefersIpadSteps(kind: InstallKind): boolean {
  if (kind === 'ios-ipad') return true;
  if (kind !== 'ios-other' || typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent;
  if (/iPhone|iPod/i.test(ua)) return false;
  return /iPad/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

function stepsFor(kind: InstallKind, t: (typeof dictionaries)['en']): string[] {
  if (prefersIpadSteps(kind)) return [t.installIpad1, t.installIpad2, t.installIpad3];
  if (kind === 'ios-iphone' || kind === 'ios-other') return [t.installIphone1, t.installIphone2, t.installIphone3];
  if (kind === 'in-app') return [t.installInApp1, t.installInApp2, t.installInApp3];
  if (kind === 'desktop' || (kind === 'native' && !/Android/i.test(navigator.userAgent))) {
    return [t.installDesktop1, t.installDesktop2];
  }
  return [t.installAndroid1, t.installAndroid2, t.installAndroid3];
}

export function InstallSheet({
  language,
  visible,
  onClose,
}: {
  language: Language;
  visible: boolean;
  onClose: () => void;
}) {
  const t = dictionaries[language];
  const [, setTick] = useState(0);
  useEffect(() => subscribeInstall(() => setTick((n) => n + 1)), []);
  const kind = installKind();
  const steps = stepsFor(kind, t);
  const native = hasNativeInstallPrompt();

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} accessibilityRole="button">
        <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation?.()}>
          <Text style={styles.kicker}>{t.installAccount}</Text>
          <Text style={styles.title}>{t.installTitle}</Text>
          <Text style={styles.body}>{t.installBody}</Text>
          {kind === 'ios-other' ? <Text style={styles.note}>{t.installSafariFirst}</Text> : null}
          {native ? (
            <PrimaryButton
              label={t.installAction}
              onPress={() => {
                void promptNativeInstall().then((ok) => {
                  if (ok) onClose();
                });
              }}
            />
          ) : null}
          <View style={styles.steps}>
            {steps.map((step, index) => (
              <View key={step} style={styles.stepRow}>
                <Text style={styles.stepNo}>{index + 1}</Text>
                <Text style={styles.stepText}>{step}</Text>
              </View>
            ))}
          </View>
          <PrimaryButton label={t.installGotIt} variant={native ? 'ghost' : 'primary'} onPress={onClose} />
        </Pressable>
      </Pressable>
    </Modal>
  );
}

/** Home card. Hidden once the app is installed, or for 30 days after “Not now”. */
export function InstallHomeCard({ language }: { language: Language }) {
  const t = dictionaries[language];
  const [, setTick] = useState(0);
  const [open, setOpen] = useState(false);
  useEffect(() => subscribeInstall(() => setTick((n) => n + 1)), []);

  if (isInstalledApp() || installKind() === 'installed' || installDismissed()) return null;

  const onInstall = () => {
    if (hasNativeInstallPrompt()) {
      void promptNativeInstall();
      return;
    }
    setOpen(true);
  };

  return (
    <>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>{t.installTitle}</Text>
        <Text style={styles.cardBody}>{t.installBody}</Text>
        <View style={styles.cardActions}>
          <Pressable accessibilityRole="button" onPress={onInstall} style={styles.installBtn}>
            <Text style={styles.installBtnText}>{t.installAction}</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={dismissInstallPrompt}
            hitSlop={8}
            style={styles.laterBtn}
          >
            <Text style={styles.laterText}>{t.installNotNow}</Text>
          </Pressable>
        </View>
      </View>
      <InstallSheet language={language} visible={open} onClose={() => setOpen(false)} />
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.md,
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
  },
  cardTitle: { fontSize: 16, fontWeight: '500', color: colors.text },
  cardBody: { marginTop: 4, fontSize: 14, lineHeight: 20, color: colors.muted },
  cardActions: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginTop: spacing.md },
  installBtn: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    minHeight: 44,
    justifyContent: 'center',
  },
  installBtnText: { color: colors.primaryText, fontSize: 15, fontWeight: '500' },
  laterBtn: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 4 },
  laterText: { color: colors.muted, fontSize: 14, textDecorationLine: 'underline' },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(28,26,23,0.45)',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  sheet: {
    backgroundColor: colors.bg,
    borderRadius: 16,
    padding: spacing.lg,
    maxWidth: 440,
    width: '100%',
    alignSelf: 'center',
  },
  kicker: {
    fontSize: 12,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  title: { marginTop: 8, fontSize: 22, fontWeight: '500', color: colors.text, letterSpacing: -0.3 },
  body: { marginTop: 8, fontSize: 15, lineHeight: 22, color: colors.muted },
  note: { marginTop: spacing.md, fontSize: 15, lineHeight: 22, color: colors.text },
  steps: { marginTop: spacing.md, marginBottom: spacing.md, gap: 12 },
  stepRow: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  stepNo: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.text,
    color: colors.primaryText,
    textAlign: 'center',
    lineHeight: 24,
    fontSize: 13,
    fontWeight: '600',
    overflow: 'hidden',
  },
  stepText: { flex: 1, fontSize: 15, lineHeight: 22, color: colors.text },
});
