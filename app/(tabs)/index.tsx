import { useEffect, useRef, useState } from 'react';
import { Image, PanResponder, Pressable, ScrollView, Text, View } from 'react-native';

import PageFrame from '@/components/PageFrame';
import PumpSummarySection from '@/components/PumpSummarySection';
import createPumpControlStyles from '@/components/styles/pumpControlStyles';
import { useDevice, type IntensityLevel } from '@/context/DeviceContext';
import { useAppTheme } from '@/context/ThemeContext';
import { fakePumpDataSource, type PumpDataSource, type PumpSummary } from '@/domain/pumpData';

const pumpDataSource: PumpDataSource = fakePumpDataSource;

const intensityLevels: IntensityLevel[] = ['Low', 'Med', 'High', 'Max'];

const intensityRanges: Record<IntensityLevel, { min: number; max: number }> = {
  Low: { min: 0, max: 25 },
  Med: { min: 26, max: 50 },
  High: { min: 51, max: 80 },
  Max: { min: 81, max: 100 },
};

const presetFlowPercent: Record<IntensityLevel, number> = {
  Low: 25,
  Med: 50,
  High: 80,
  Max: 100,
};

function clampFlowPercent(value: number) {
  return Math.round(Math.max(0, Math.min(100, value)));
}

function getIntensityLevel(flowPercent: number): IntensityLevel {
  return intensityLevels.find((level) => {
    const range = intensityRanges[level];
    return flowPercent >= range.min && flowPercent <= range.max;
  }) ?? 'Max';
}

export default function TabOneScreen() {
  const { theme } = useAppTheme();
  const styles = createPumpControlStyles(theme);
  const [pumpSummary, setPumpSummary] = useState<PumpSummary | null>(null);
  const [isPumpSummaryLoading, setIsPumpSummaryLoading] = useState(true);
  const [hasPumpSummaryError, setHasPumpSummaryError] = useState(false);
  const {
    isSpraying,
    setIsSpraying,
    flowPercent,
    setFlowPercent,
    intensityLevel,
    setIntensityLevel,
  } = useDevice();
  const isSprayingRef = useRef(isSpraying);
  isSprayingRef.current = isSpraying;
  const activeIntensityRange = intensityRanges[intensityLevel];
  const flowTrackWidth = useRef(1);
  const flowStartPercent = useRef(80);
  const flowRate = isSpraying ? (flowPercent * 0.4).toFixed(1) : '0.0';

  useEffect(() => {
    let isCurrent = true;

    async function loadPumpSummary() {
      try {
        const summary = await pumpDataSource.getPumpSummary();
        if (isCurrent) setPumpSummary(summary);
      } catch {
        if (isCurrent) setHasPumpSummaryError(true);
      } finally {
        if (isCurrent) setIsPumpSummaryLoading(false);
      }
    }

    void loadPumpSummary();

    return () => {
      isCurrent = false;
    };
  }, []);

  function updateFlow(value: number) {
    const nextFlowPercent = clampFlowPercent(value);

    setFlowPercent(nextFlowPercent);
    setIntensityLevel(getIntensityLevel(nextFlowPercent));
    if (nextFlowPercent === 0) {
      isSprayingRef.current = false;
      setIsSpraying(false);
    }
  }

  function toggleSpraying() {
    if (isSpraying) {
      setIsSpraying(false);
      return;
    }

    if (flowPercent === 0) {
      updateFlow(presetFlowPercent[intensityLevel]);
    }

    setIsSpraying(true);
  }

  const flowSliderResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => isSprayingRef.current,
      onMoveShouldSetPanResponder: () => isSprayingRef.current,
      onPanResponderGrant: (event) => {
        if (!isSprayingRef.current) return;

        const usableWidth = Math.max(flowTrackWidth.current - 22, 1);
        const selectedPercent = clampFlowPercent(
          ((event.nativeEvent.locationX - 11) / usableWidth) * 100
        );

        flowStartPercent.current = selectedPercent;
        updateFlow(selectedPercent);
      },
      onPanResponderMove: (_, gestureState) => {
        if (!isSprayingRef.current) return;

        const usableWidth = Math.max(flowTrackWidth.current - 22, 1);
        const nextPercent = clampFlowPercent(
          flowStartPercent.current + (gestureState.dx / usableWidth) * 100
        );

        updateFlow(nextPercent);
      },
    })
  ).current;

  function selectIntensity(level: IntensityLevel) {
    updateFlow(presetFlowPercent[level]);
  }

  function adjustFlow(amount: number) {
    updateFlow(flowPercent + amount);
  }

  return (
    <PageFrame backgroundColor={theme.colors.pageBackground}>
      <ScrollView
          style={styles.screen}
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}>
        <View style={styles.statusSection}>
          <View style={styles.statusPill}>
            <View style={[styles.statusDot, !isSpraying && styles.statusDotOff]} />
            <Text style={[styles.statusText, !isSpraying && styles.statusTextOff]}>
              {isSpraying ? 'ACTIVE • SPRAYING' : 'SYSTEM • STOPPED'}
            </Text>
          </View>

          <View style={styles.flowRateRow}>
            <Text style={styles.flowRate}>{flowRate}</Text>
            <Text style={styles.flowUnit}>L/min</Text>
          </View>
        </View>

        <View style={styles.buttonRing}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={isSpraying ? 'Stop spray' : 'Start spray'}
            accessibilityHint="Changes the spray control shown in this screen."
            onPress={toggleSpraying}
            style={({ pressed }) => [styles.sprayButton, pressed && styles.sprayButtonPressed]}>
            <Image
              accessibilityElementsHidden
              source={require('../../assets/power.png')}
              style={styles.powerIcon}
            />
            <Text style={styles.buttonTitle}>{isSpraying ? 'STOP SPRAY' : 'START SPRAY'}</Text>
            <Text style={styles.buttonSubtitle}>
              Intensity: {flowPercent}% ({intensityLevel})
            </Text>
          </Pressable>
        </View>

        <View style={styles.pressureController}>
          <View style={styles.intensitySelector} accessibilityRole="radiogroup">
            {intensityLevels.map((level) => {
              const isSelected = intensityLevel === level;

              return (
                <Pressable
                  key={level}
                  disabled={!isSpraying}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: isSelected, disabled: !isSpraying }}
                  onPress={() => selectIntensity(level)}
                  style={[
                    styles.intensityOption,
                    isSelected && styles.intensityOptionSelected,
                    !isSpraying && styles.controlDisabled,
                  ]}>
                  <Text
                    style={[styles.intensityOptionText, isSelected && styles.intensityOptionTextSelected]}>
                    {level}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.precisionCard}>
            <View style={styles.precisionHeading}>
              <View>
                <Text style={styles.precisionTitle}>Precise Flow Control</Text>
                <Text style={styles.precisionRange}>
                  {intensityLevel} range: {activeIntensityRange.min}–{activeIntensityRange.max}%
                </Text>
              </View>
              <Text style={styles.precisionValue}>{flowPercent}%</Text>
            </View>

            <View
              {...flowSliderResponder.panHandlers}
              accessibilityLabel={`Precise flow level ${flowPercent} percent, ${intensityLevel} range ${activeIntensityRange.min} to ${activeIntensityRange.max} percent`}
              accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
              accessibilityRole="adjustable"
              accessibilityState={{ disabled: !isSpraying }}
              accessibilityValue={{ min: 0, max: 100, now: flowPercent }}
              onAccessibilityAction={(event) => {
                if (!isSpraying) return;

                if (event.nativeEvent.actionName === 'increment') {
                  adjustFlow(5);
                } else if (event.nativeEvent.actionName === 'decrement') {
                  adjustFlow(-5);
                }
              }}
              onLayout={(event) => {
                flowTrackWidth.current = event.nativeEvent.layout.width;
              }}
              style={[styles.flowTrackOuter, !isSpraying && styles.controlDisabled]}>
              <View pointerEvents="none" style={styles.flowTrackBase}>
                <View style={[styles.flowFill, { width: `${flowPercent}%` }]} />
                {[25, 50, 80].map((rangeBoundary) => (
                  <View
                    key={rangeBoundary}
                    style={[styles.rangeMarker, { left: `${rangeBoundary}%` }]}
                  />
                ))}
                <View
                  style={[
                    styles.flowThumb,
                    {
                      left: `${flowPercent}%`,
                      transform: [
                        { translateX: flowPercent === 0 ? 0 : flowPercent === 100 ? -22 : -11 },
                      ],
                    },
                  ]}
                />
              </View>
            </View>

            <View style={styles.adjustmentRow}>
              <Pressable
                disabled={!isSpraying}
                accessibilityRole="button"
                accessibilityLabel="Decrease flow by 5 percent"
                onPress={() => adjustFlow(-5)}
                style={[styles.adjustmentButton, !isSpraying && styles.controlDisabled]}>
                <Text style={styles.adjustmentButtonText}>− 5%</Text>
              </Pressable>
              <Pressable
                disabled={!isSpraying}
                accessibilityRole="button"
                accessibilityLabel="Increase flow by 5 percent"
                onPress={() => adjustFlow(5)}
                style={[styles.adjustmentButton, !isSpraying && styles.controlDisabled]}>
                <Text style={styles.adjustmentButtonText}>+ 5%</Text>
              </Pressable>
            </View>
          </View>
        </View>

        <PumpSummarySection
          isLoading={isPumpSummaryLoading}
          hasError={hasPumpSummaryError}
          summary={pumpSummary}
        />
      </ScrollView>
    </PageFrame>
  );
}
