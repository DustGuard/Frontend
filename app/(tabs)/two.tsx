import { useState } from 'react';
import { Pressable, ScrollView, Switch, Text, TextInput, View } from 'react-native';

import PageFrame from '@/components/PageFrame';
import { createScheduleSprayStyles } from '@/components/styles/scheduleSprayStyles';
import { useAppTheme } from '@/context/ThemeContext';

type Intensity = 'Low' | 'Med' | 'High' | 'Max';
type SprayInterval = 'Every 2h' | 'Every 4h' | 'Daily';

type SavedSpray = {
  id: number;
  label: string;
  intensity: Intensity;
  flowPercent: number;
  durationMinutes: number;
  interval: SprayInterval;
  dailyTime?: string;
  isEnabled: boolean;
};

const intensityOptions: Intensity[] = ['Low', 'Med', 'High', 'Max'];
const intervalOptions: SprayInterval[] = ['Every 2h', 'Every 4h', 'Daily'];
const intensityPercent: Record<Intensity, number> = {
  Low: 25,
  Med: 50,
  High: 80,
  Max: 100,
};

const initialSprays: SavedSpray[] = [
  {
    id: 1,
    label: 'Morning Perimeter',
    intensity: 'High',
    flowPercent: 80,
    durationMinutes: 15,
    interval: 'Every 4h',
    isEnabled: true,
  },
  {
    id: 2,
    label: 'Evening Flush',
    intensity: 'Low',
    flowPercent: 30,
    durationMinutes: 10,
    interval: 'Daily',
    dailyTime: '18:00',
    isEnabled: false,
  },
];

function getIntensityLabel(intensity: Intensity, flowPercent: number) {
  return `${intensity} (${flowPercent}%)`;
}

function getIntervalLabel(interval: SprayInterval) {
  return interval.replace(/h$/, ' hours');
}

export default function ScheduleSprayScreen() {
  const { theme } = useAppTheme();
  const styles = createScheduleSprayStyles(theme);
  const [scheduleLabel, setScheduleLabel] = useState('Afternoon Washdown');
  const [intensity, setIntensity] = useState<Intensity>('Med');
  const [durationMinutes, setDurationMinutes] = useState(15);
  const [interval, setInterval] = useState<SprayInterval>('Every 4h');
  const [savedSprays, setSavedSprays] = useState(initialSprays);
  const [sliderWidth, setSliderWidth] = useState(0);

  function updateDuration(locationX: number) {
    if (sliderWidth <= 0) return;

    const percent = Math.max(0, Math.min(1, locationX / sliderWidth));
    const steps = Math.round(percent * 11);
    setDurationMinutes(5 + steps * 5);
  }

  function saveSchedule() {
    const label = scheduleLabel.trim();
    if (!label) return;

    setSavedSprays((currentSprays) => [
      ...currentSprays,
      {
        id: Date.now(),
        label,
        intensity,
        flowPercent: intensityPercent[intensity],
        durationMinutes,
        interval,
        isEnabled: true,
      },
    ]);
  }

  function toggleSpray(id: number, isEnabled: boolean) {
    setSavedSprays((currentSprays) =>
      currentSprays.map((spray) => (spray.id === id ? { ...spray, isEnabled } : spray)),
    );
  }

  return (
    <PageFrame backgroundColor={theme.colors.pageBackground}>
      <ScrollView
          style={styles.screen}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled">
        <View style={styles.formCard}>
          <Text style={styles.formTitle}>Add Scheduled Spray</Text>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Schedule Label</Text>
            <TextInput
              accessibilityLabel="Schedule label"
              onChangeText={setScheduleLabel}
              placeholder="Name this schedule"
              placeholderTextColor={styles.inputPlaceholder.color}
              style={styles.labelInput}
              value={scheduleLabel}
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Spray Intensity</Text>
            <View style={styles.segmentGroup}>
              {intensityOptions.map((option) => {
                const isSelected = intensity === option;
                return (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ selected: isSelected }}
                    key={option}
                    onPress={() => setIntensity(option)}
                    style={[styles.segmentOption, isSelected && styles.segmentOptionSelected]}>
                    <Text style={[styles.segmentText, isSelected && styles.segmentTextSelected]}>
                      {option}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <View style={styles.fieldHeading}>
              <Text style={styles.fieldLabel}>Length of Time</Text>
              <Text style={styles.durationValue}>{durationMinutes} min</Text>
            </View>
            <View
              accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
              accessibilityLabel="Spray duration"
              accessibilityRole="adjustable"
              accessibilityValue={{ min: 5, max: 60, now: durationMinutes, text: `${durationMinutes} minutes` }}
              onAccessibilityAction={({ nativeEvent }) => {
                const change = nativeEvent.actionName === 'increment' ? 5 : -5;
                setDurationMinutes((value) => Math.max(5, Math.min(60, value + change)));
              }}
              onLayout={({ nativeEvent }) => setSliderWidth(nativeEvent.layout.width)}
              onMoveShouldSetResponder={() => true}
              onResponderGrant={({ nativeEvent }) => updateDuration(nativeEvent.locationX)}
              onResponderMove={({ nativeEvent }) => updateDuration(nativeEvent.locationX)}
              style={styles.durationTrack}>
              <View style={[styles.durationFill, { width: `${((durationMinutes - 5) / 55) * 100}%` }]} />
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Time Interval</Text>
            <View style={styles.segmentGroup}>
              {intervalOptions.map((option) => {
                const isSelected = interval === option;
                return (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ selected: isSelected }}
                    key={option}
                    onPress={() => setInterval(option)}
                    style={[styles.segmentOption, isSelected && styles.segmentOptionSelected]}>
                    <Text style={[styles.segmentText, isSelected && styles.segmentTextSelected]}>
                      {option}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <Pressable
            accessibilityRole="button"
            onPress={saveSchedule}
            style={({ pressed }) => [styles.saveButton, pressed && styles.saveButtonPressed]}>
            <Text style={styles.saveButtonText}>＋  Save Scheduled Spray</Text>
          </Pressable>
        </View>

        <View style={styles.savedSection}>
          <Text style={styles.savedTitle}>Saved Sprays</Text>
          <View style={styles.savedList}>
            {savedSprays.map((spray) => (
              <View key={spray.id} style={styles.savedCard}>
                <View style={styles.savedText}>
                  <Text numberOfLines={1} style={styles.savedLabel}>{spray.label}</Text>
                  <Text style={styles.savedDetails}>
                    {getIntensityLabel(spray.intensity, spray.flowPercent)}
                    {' • '}{spray.durationMinutes} min
                    {' • '}{spray.interval === 'Daily' ? `Daily ${spray.dailyTime ?? ''}` : getIntervalLabel(spray.interval)}
                  </Text>
                </View>
                <Switch
                  accessibilityLabel={`${spray.label} schedule`}
                  onValueChange={(isEnabled) => toggleSpray(spray.id, isEnabled)}
                  trackColor={{ false: styles.switchTrack.color, true: styles.switchActive.color }}
                  thumbColor={styles.switchThumb.color}
                  value={spray.isEnabled}
                />
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </PageFrame>
  );
}
