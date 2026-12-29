import { StyleSheet } from 'react-native';

export function createScheduleSprayStyles(isDark: boolean) {
  const colors = isDark
    ? {
        background: '#11120f',
        card: '#1d1e1b',
        input: '#10110f',
        text: '#e5e3dc',
        muted: '#c5c8d1',
        border: '#444752',
        accent: '#afc2ff',
        accentText: '#082450',
        inactiveTrack: '#373833',
        activeTrack: '#afc2ff',
        thumb: '#e5e3dc',
      }
    : {
        background: '#faf8f1',
        card: '#f3f1e9',
        input: '#ffffff',
        text: '#242522',
        muted: '#4c505d',
        border: '#c4c9d8',
        accent: '#0647ae',
        accentText: '#ffffff',
        inactiveTrack: '#d8d7d1',
        activeTrack: '#0647ae',
        thumb: '#ffffff',
      };

  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      paddingHorizontal: 20,
      paddingTop: 24,
      paddingBottom: 92,
      gap: 32,
    },
    formCard: {
      padding: 24,
      borderRadius: 24,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.card,
      gap: 22,
    },
    formTitle: {
      fontFamily: 'HubotSansExpandedBold',
      color: colors.text,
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
      color: colors.text,
      fontSize: 13,
      lineHeight: 18,
    },
    labelInput: {
      height: 40,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 18,
      paddingHorizontal: 16,
      backgroundColor: colors.input,
      color: colors.text,
      fontFamily: 'HubotSansExpandedBold',
      fontSize: 12,
    },
    inputPlaceholder: {
      color: colors.muted,
    },
    segmentGroup: {
      minHeight: 44,
      padding: 4,
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 24,
      backgroundColor: colors.input,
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
      color: colors.muted,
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
      backgroundColor: colors.inactiveTrack,
      overflow: 'hidden',
    },
    durationFill: {
      height: '100%',
      backgroundColor: '#ffffff',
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
      color: colors.text,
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
      backgroundColor: colors.card,
    },
    savedText: {
      flex: 1,
      gap: 4,
    },
    savedLabel: {
      fontFamily: 'HubotSansExpandedBold',
      color: colors.text,
      fontSize: 15,
      lineHeight: 20,
    },
    savedDetails: {
      fontFamily: 'HubotSansExpandedBold',
      color: colors.muted,
      fontSize: 9,
      lineHeight: 14,
    },
    switchTrack: {
      color: colors.inactiveTrack,
    },
    switchActive: {
      color: colors.accent,
    },
    switchThumb: {
      color: '#f3f3f3',
    },
  });
}
