import { Text, View } from 'react-native';

import type { DailyWaterUsage, PumpSummary } from '@/domain/pumpData';
import styles from '@/components/styles/pumpControlStyles';

type PumpSummarySectionProps = {
  isLoading: boolean;
  hasError: boolean;
  summary: PumpSummary | null;
};

function formatLiters(liters: number) {
  return `${liters.toLocaleString('en-US')} L`;
}

function getUsagePercent(used: number, limit: number) {
  if (limit <= 0) return 0;
  return Math.max(0, Math.min(100, (used / limit) * 100));
}

function UsageCard({
  title,
  value,
  detail,
  percent,
}: {
  title: string;
  value: string;
  detail: string;
  percent: number;
}) {
  return (
    <View style={styles.summaryCard}>
      <View style={styles.summaryCardHeading}>
        <Text style={styles.summaryCardTitle}>{title}</Text>
        <Text style={styles.summaryCardDetail}>{detail}</Text>
      </View>
      <Text style={styles.summaryCardValue}>{value}</Text>
      <View
        accessibilityLabel={`${title}: ${percent}%`}
        accessibilityRole="progressbar"
        accessibilityValue={{ min: 0, max: 100, now: percent }}
        style={styles.summaryProgressTrack}>
        <View style={[styles.summaryProgressFill, { width: `${percent}%` }]} />
      </View>
    </View>
  );
}

function WeeklyUsageCard({ weeklyWaterUsage }: { weeklyWaterUsage: DailyWaterUsage[] }) {
  const weeklyTotal = weeklyWaterUsage.reduce((total, day) => total + day.litersUsed, 0);
  const highestDailyUsage = Math.max(1, ...weeklyWaterUsage.map((day) => day.litersUsed));

  return (
    <View style={styles.summaryCard}>
      <View style={styles.weeklyHeading}>
        <Text style={styles.summaryCardTitle}>Weekly Water Usage</Text>
        <Text style={styles.summaryCardDetail}>{formatLiters(weeklyTotal)}</Text>
      </View>
      <Text style={styles.weeklySubheading}>Mon–Sun total</Text>
      <View
        accessibilityLabel={`Weekly water usage, ${formatLiters(weeklyTotal)} total`}
        style={styles.weeklyChart}>
        {weeklyWaterUsage.map((day) => {
          const isHighestDay = day.litersUsed === highestDailyUsage;
          const barHeight = Math.max(4, (day.litersUsed / highestDailyUsage) * 88);

          return (
            <View key={day.dayLabel} style={styles.weeklyBarColumn}>
              <View
                style={[
                  styles.weeklyBar,
                  { height: barHeight },
                  isHighestDay && styles.weeklyBarHighest,
                ]}
              />
              <Text style={styles.weekdayLabel}>{day.dayLabel}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

export default function PumpSummarySection({
  isLoading,
  hasError,
  summary,
}: PumpSummarySectionProps) {
  return (
    <View style={styles.summarySection}>
      <View style={styles.summaryDivider} />
      <Text style={styles.summaryTitle}>Water Usage Summary</Text>

      {isLoading ? (
        <View style={styles.summaryMessageCard}>
          <Text style={styles.summaryMessage}>Loading water usage…</Text>
        </View>
      ) : hasError || !summary ? (
        <View style={styles.summaryMessageCard}>
          <Text style={styles.summaryMessage}>
            Could not load the pump summary. The device may be out of range or have a fault. Contact a technician.
          </Text>
        </View>
      ) : (
        <View style={styles.summaryCards}>
          <UsageCard
            title="Tanker Water Level"
            value={formatLiters(summary.remainingWaterLiters)}
            detail={`of ${formatLiters(summary.tankCapacityLiters)} capacity`}
            percent={getUsagePercent(summary.remainingWaterLiters, summary.tankCapacityLiters)}
          />
          <UsageCard
            title="Today's Water Used"
            value={formatLiters(summary.todayWaterUsedLiters)}
            detail={`of ${formatLiters(summary.dailyWaterLimitLiters)} daily limit`}
            percent={getUsagePercent(summary.todayWaterUsedLiters, summary.dailyWaterLimitLiters)}
          />
          <WeeklyUsageCard weeklyWaterUsage={summary.weeklyWaterUsage} />
          <View style={styles.summaryCard}>
            <View style={styles.weeklyHeading}>
              <Text style={styles.summaryCardTitle}>Monthly Water Usage</Text>
              <Text style={styles.summaryCardDetail}>Current month</Text>
            </View>
            <Text style={styles.summaryCardValue}>{formatLiters(summary.monthlyWaterUsedLiters)}</Text>
          </View>
        </View>
      )}
    </View>
  );
}
