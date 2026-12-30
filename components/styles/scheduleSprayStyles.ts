import { StyleSheet } from 'react-native';

import type { AppTheme } from '@/constants/theme';

export function createScheduleSprayStyles(theme: AppTheme) {
  const { colors } = theme;

  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.pageBackground,
    },
    content: {
      paddingHorizontal: 20,
      paddingTop: 24,
      paddingBottom: 24,
      gap: 32,
    },
    formCard: {
      padding: 24,
      borderRadius: 24,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.cardBackground,
      gap: 22,
    },
    formTitle: {
      fontFamily: 'HubotSansExpandedBold',
      color: colors.textPrimary,
      fontSize: 22,
      lineHeight: 29,
    },
    fieldGroup: {
      gap: 8,
    },
    fieldHeading: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    fieldLabel: {
      fontFamily: 'HubotSansExpandedBold',
      color: colors.textPrimary,
      fontSize: 13,
      lineHeight: 18,
    },
    labelInput: {
      height: 40,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 18,
      paddingHorizontal: 16,
      backgroundColor: colors.inputBackground,
      color: colors.textPrimary,
      fontFamily: 'HubotSansExpandedBold',
      fontSize: 12,
    },
    inputPlaceholder: {
      color: colors.textMuted,
    },
    segmentGroup: {
      minHeight: 44,
      padding: 4,
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 24,
      backgroundColor: colors.inputBackground,
    },
    segmentOption: {
      flex: 1,
      minHeight: 34,
      paddingHorizontal: 4,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 18,
    },
    segmentOptionSelected: {
      backgroundColor: colors.accent,
    },
    segmentText: {
      fontFamily: 'HubotSansExpandedBold',
      color: colors.textMuted,
      fontSize: 11,
    },
    segmentTextSelected: {
      color: colors.accentText,
    },
    durationValue: {
      fontFamily: 'HubotSansExpandedBold',
      color: colors.accent,
      fontSize: 12,
    },
    durationTrack: {
      height: 16,
      justifyContent: 'center',
      backgroundColor: colors.inactive,
      overflow: 'hidden',
    },
    durationFill: {
      height: '100%',
      backgroundColor: colors.controlFill,
    },
    saveButton: {
      minHeight: 50,
      paddingHorizontal: 12,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 26,
      backgroundColor: colors.accent,
    },
    saveButtonPressed: {
      opacity: 0.8,
    },
    saveButtonText: {
      fontFamily: 'HubotSansExpandedBold',
      color: colors.accentText,
      fontSize: 13,
    },
    savedSection: {
      gap: 14,
    },
    savedTitle: {
      fontFamily: 'HubotSansExpandedBold',
      color: colors.textPrimary,
      fontSize: 18,
      lineHeight: 24,
    },
    savedList: {
      gap: 10,
    },
    savedCard: {
      minHeight: 94,
      paddingHorizontal: 22,
      paddingVertical: 17,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 24,
      backgroundColor: colors.cardBackground,
    },
    savedText: {
      flex: 1,
      gap: 4,
    },
    savedLabel: {
      fontFamily: 'HubotSansExpandedBold',
      color: colors.textPrimary,
      fontSize: 15,
      lineHeight: 20,
    },
    savedDetails: {
      fontFamily: 'HubotSansExpandedBold',
      color: colors.textMuted,
      fontSize: 9,
      lineHeight: 14,
    },
    switchTrack: {
      color: colors.inactive,
    },
    switchActive: {
      color: colors.accent,
    },
    switchThumb: {
      color: colors.controlFill,
    },
  });
}
