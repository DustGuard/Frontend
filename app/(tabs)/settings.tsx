import { useState } from 'react';
import { Pressable, ScrollView, Switch, Text, TextInput, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import PageFrame from '@/components/PageFrame';
import { createSettingsStyles } from '@/components/styles/settingsStyles';
import type { AccentName } from '@/constants/theme';
import { useAppTheme } from '@/context/ThemeContext';

const themeOptions: { name: string; accentName: AccentName; description: string }[] = [
  { name: 'Hydro Cobalt', accentName: 'hydroCobalt', description: 'Active Default' },
  { name: 'Signal Red', accentName: 'signalRed', description: 'High Visibility' },
  { name: 'Site Amber', accentName: 'siteAmber', description: 'Daylight Contrast' },
  { name: 'Warmstone', accentName: 'warmstone', description: 'Minimal Neutral' },
];

export default function SettingsScreen() {
  const { theme, mode, setMode, accentName, setAccentName } = useAppTheme();
  const [isPumpLocked, setIsPumpLocked] = useState(false);
  const [isBiometricEnabled, setIsBiometricEnabled] = useState(true);
  const [waterPrice, setWaterPrice] = useState('30');
  const styles = createSettingsStyles(theme);

  return (
    <PageFrame backgroundColor={theme.colors.pageBackground}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <Text style={styles.pageTitle}>Settings</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Security &amp; App Lock</Text>
          <View style={styles.settingCard}>
            <View style={styles.settingCopy}>
              <Text style={styles.settingTitle}>Lock Pump Controls</Text>
              <Text style={styles.settingDescription}>
                Require authentication before starting or adjusting spray flow.
              </Text>
            </View>
            <Switch
              accessibilityLabel="Lock pump controls"
              onValueChange={setIsPumpLocked}
              trackColor={{ false: styles.switchTrack.color, true: theme.colors.accent }}
              thumbColor={styles.switchThumb.color}
              value={isPumpLocked}
            />
          </View>

          <View style={styles.settingCard}>
            <SymbolView
              name={{ ios: 'touchid', android: 'fingerprint', web: 'fingerprint' }}
              size={22}
              tintColor={theme.colors.accent}
            />
            <View style={styles.settingCopy}>
              <Text style={styles.settingTitle}>Biometric Unlock</Text>
              <Text style={styles.settingDescription}>
                Use fingerprint or face recognition to unlock pump controls.
              </Text>
            </View>
            <Switch
              accessibilityLabel="Biometric unlock"
              onValueChange={setIsBiometricEnabled}
              trackColor={{ false: styles.switchTrack.color, true: theme.colors.accent }}
              thumbColor={styles.switchThumb.color}
              value={isBiometricEnabled}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Appearance &amp; Custom Themes</Text>
          <View style={styles.settingCard}>
            <Text style={styles.settingTitle}>Dark Mode</Text>
            <Switch
              accessibilityLabel="Dark mode"
              onValueChange={(isEnabled) => setMode(isEnabled ? 'dark' : 'light')}
              trackColor={{ false: styles.switchTrack.color, true: theme.colors.accent }}
              thumbColor={styles.switchThumb.color}
              value={mode === 'dark'}
            />
          </View>
          <View style={styles.themeGrid}>
            {themeOptions.map((theme) => {
              const isSelected = accentName === theme.accentName;
              return (
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected }}
                  key={theme.name}
                  onPress={() => setAccentName(theme.accentName)}
                  style={[styles.themeCard, isSelected && styles.themeCardSelected]}>
                  <Text style={[styles.themeName, isSelected && styles.themeNameSelected]}>
                    {theme.name}
                  </Text>
                  <Text style={[styles.themeDescription, isSelected && styles.themeDescriptionSelected]}>
                    {theme.description}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Price Calculation Tariff</Text>
          <View style={styles.settingCard}>
            <View style={styles.priceField}>
              <Text style={styles.settingTitle}>Water Price (ETB / m³)</Text>
              <View style={styles.priceInputRow}>
                <Text style={styles.priceIcon}>▣</Text>
                <TextInput
                  accessibilityLabel="Water price in ETB per cubic meter"
                  keyboardType="decimal-pad"
                  onChangeText={setWaterPrice}
                  selectTextOnFocus
                  style={styles.priceInput}
                  value={waterPrice}
                />
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </PageFrame>
  );
}
