import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { dictionaries } from '../i18n/strings';
import { colors } from '../theme';

export type AppTab = 'home' | 'add' | 'account';

function HomeIcon({ color }: { color: string }) {
  return (
    <View style={iconStyles.home}>
      <View
        style={[
          iconStyles.roof,
          {
            borderBottomColor: color,
          },
        ]}
      />
      <View style={[iconStyles.house, { borderColor: color }]} />
    </View>
  );
}

function PlusIcon({ color }: { color: string }) {
  return (
    <View style={iconStyles.plus}>
      <View style={[iconStyles.plusH, { backgroundColor: color }]} />
      <View style={[iconStyles.plusV, { backgroundColor: color }]} />
    </View>
  );
}

function PersonIcon({ color }: { color: string }) {
  return (
    <View style={iconStyles.person}>
      <View style={[iconStyles.head, { borderColor: color }]} />
      <View style={[iconStyles.shoulders, { borderColor: color }]} />
    </View>
  );
}

const ICONS = { home: HomeIcon, add: PlusIcon, account: PersonIcon };

export function AppTabBar({
  language,
  active,
  onPress,
}: {
  language: 'en' | 'id';
  active: AppTab;
  onPress: (tab: AppTab) => void;
}) {
  const t = dictionaries[language];
  const insets = useSafeAreaInsets();
  const tabs: { id: AppTab; label: string }[] = [
    { id: 'home', label: t.tabHome },
    { id: 'add', label: t.tabAdd },
    { id: 'account', label: t.account },
  ];

  return (
    <View style={[styles.bar, { bottom: 10 + insets.bottom }]}>
      {tabs.map((tab) => {
        const on = tab.id === active;
        const color = on ? colors.text : colors.muted;
        const Icon = ICONS[tab.id];
        return (
          <Pressable
            key={tab.id}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            accessibilityLabel={tab.label}
            onPress={() => onPress(tab.id)}
            style={[styles.tab, on && styles.tabOn]}
          >
            <Icon color={color} />
            <Text style={[styles.label, on && styles.labelOn]} numberOfLines={1}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/** Space the scroll content clears so the floating bar does not cover the last row. */
export function tabBarClearance(bottomInset: number): number {
  return 78 + bottomInset;
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: 12,
    right: 12,
    height: 68,
    padding: 6,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    gap: 4,
    shadowColor: '#1C1A17',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 18,
    elevation: 8,
  },
  tab: {
    flex: 1,
    minHeight: 54,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  tabOn: { backgroundColor: '#E7E2D8' },
  label: { fontSize: 11, fontWeight: '500', color: colors.muted },
  labelOn: { fontWeight: '600', color: colors.text },
});

const iconStyles = StyleSheet.create({
  home: { width: 18, height: 16, alignItems: 'center' },
  roof: {
    width: 0,
    height: 0,
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderBottomWidth: 7,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  house: { width: 12, height: 8, marginTop: -1, borderWidth: 1.6, borderTopWidth: 0 },
  plus: { width: 18, height: 18, alignItems: 'center', justifyContent: 'center' },
  plusH: { position: 'absolute', width: 14, height: 1.8, borderRadius: 1 },
  plusV: { position: 'absolute', width: 1.8, height: 14, borderRadius: 1 },
  person: { width: 18, height: 16, alignItems: 'center' },
  head: { width: 7, height: 7, borderRadius: 4, borderWidth: 1.6 },
  shoulders: {
    width: 14,
    height: 6,
    marginTop: 2,
    borderTopLeftRadius: 7,
    borderTopRightRadius: 7,
    borderWidth: 1.6,
    borderBottomWidth: 0,
  },
});
