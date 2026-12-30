import { StyleSheet } from 'react-native';

import type { AppTheme } from '@/constants/theme';

export function createSettingsStyles(theme: AppTheme) {
  const { colors } = theme;

  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.pageBackground,
    },
    content: {
      paddingHorizontal: 20,
      paddingTop: 20,
      paddingBottom: 24,
      gap: 24,
    },
    pageTitle: {
      fontFamily: 'HubotSansExpandedBold',
      color: colors.textPrimary,
      fontSize: 24,
      lineHeight: 32,
    },
    section: {
      gap: 10,
    },
    sectionTitle: {
      fontFamily: 'HubotSansExpandedBold',
      color: colors.textPrimary,
      fontSize: 16,
      lineHeight: 22,
    },
    settingCard: {
      minHeight: 74,
      paddingHorizontal: 22,
      paddingVertical: 18,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 14,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 23,
      backgroundColor: colors.cardBackground,
    },
    settingCopy: {
      flex: 1,
      gap: 5,
    },
    settingTitle: {
      fontFamily: 'HubotSansExpandedBold',
      color: colors.textPrimary,
      fontSize: 14,
      lineHeight: 19,
    },
    settingDescription: {
      fontFamily: 'HubotSansExpandedBold',
      color: colors.textMuted,
      fontSize: 10,
      lineHeight: 16,
    },
    switchTrack: {
      color: colors.inactive,
    },
    switchThumb: {
      color: colors.controlFill,
    },
    themeGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      rowGap: 8,
    },
    themeCard: {
      width: '47.5%',
      minHeight: 70,
      paddingHorizontal: 15,
      paddingVertical: 12,
      justifyContent: 'center',
      gap: 4,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 22,
      backgroundColor: colors.cardBackground,
    },
    themeCardSelected: {
      borderColor: colors.accent,
      backgroundColor: colors.accent,
    },
    themeName: {
      fontFamily: 'HubotSansExpandedBold',
      color: colors.textPrimary,
      fontSize: 11,
      lineHeight: 16,
    },
    themeNameSelected: {
      color: colors.accentText,
    },
    themeDescription: {
      fontFamily: 'HubotSansExpandedBold',
      color: colors.textMuted,
      fontSize: 9,
      lineHeight: 13,
    },
    themeDescriptionSelected: {
      color: colors.accentText,
    },
    priceField: {
      flex: 1,
      gap: 8,
    },
    priceInputRow: {
      height: 40,
      paddingHorizontal: 12,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 18,
      backgroundColor: colors.inputBackground,
    },
    priceIcon: {
      color: colors.textMuted,
      fontSize: 16,
    },
    priceInput: {
      flex: 1,
      padding: 0,
      fontFamily: 'HubotSansExpandedBold',
      color: colors.textPrimary,
      fontSize: 13,
    },
  });
}
