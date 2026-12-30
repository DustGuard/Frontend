import { Text, View } from 'react-native';

import type { PumpSummary } from '@/domain/pumpData';
import createPumpControlStyles from '@/components/styles/pumpControlStyles';
import { useAppTheme } from '@/context/ThemeContext';

type PumpSummarySectionProps = {
  isLoading: boolean;
  hasError: boolean;
  summary: PumpSummary | null;
};

type PumpControlStyles = ReturnType<typeof createPumpControlStyles>;

function formatLiters(liters: number) {
  return `${liters.toLocaleString('en-US')} L`;
}

function formatLabel(value: string) {
  return value
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/^./, (firstLetter) => firstLetter.toUpperCase());
}

function SummaryCard({
  title,
  value,
  detail,
  styles,
}: {
  title: string;
  value: string;
  detail?: string;
  styles: PumpControlStyles;
}) {
  return (
    <View style={styles.summaryCard}>
      <Text style={styles.summaryCardTitle}>{title}</Text>
      <Text style={styles.summaryCardValue}>{value}</Text>
      {detail ? <Text style={styles.summaryCardDetail}>{detail}</Text> : null}
    </View>
  );
}

export default function PumpSummarySection({
  isLoading,
  hasError,
  summary,
}: PumpSummarySectionProps) {
  const { theme } = useAppTheme();
  const styles = createPumpControlStyles(theme);

  return (
    <View style={styles.summarySection}>
      <View style={styles.summaryDivider} />
      <Text style={styles.summaryTitle}>Pump Summary</Text>

      {isLoading ? (
        <View style={styles.summaryMessageCard}>
          <Text style={styles.summaryMessage}>Loading pump summary…</Text>
        </View>
      ) : hasError || !summary ? (
        <View style={styles.summaryMessageCard}>
          <Text style={styles.summaryMessage}>
            Could not load the pump summary. The device may be out of range or have a fault. Contact a technician.
          </Text>
        </View>
      ) : (
        <View style={styles.summaryCards}>
          <SummaryCard
            styles={styles}
            title="Pump"
            value={summary.isPumpRunning ? 'Running' : 'Stopped'}
            detail={`${formatLabel(summary.mode)} mode`}
          />
          <SummaryCard
            styles={styles}
            title="Tank State"
            value={formatLabel(summary.tankState)}
            detail={`Dust: ${formatLabel(summary.dustState)} (${summary.dustLpoPercent}% LPO)`}
          />
          <SummaryCard
            styles={styles}
            title="Total Water Used"
            value={formatLiters(summary.totalWaterUsedLiters)}
            detail="Cumulative device total"
          />
          <SummaryCard
            styles={styles}
            title="Reported Total Cost"
            value={`${summary.totalWaterCostEtb.toLocaleString('en-US')} ETB`}
            detail="Cumulative device total"
          />
          <View style={styles.summaryMessageCard}>
            <Text style={styles.summaryCardTitle}>Device Message</Text>
            <Text style={styles.summaryMessage}>{summary.lastMessage}</Text>
            {summary.alert !== 'none' ? (
              <Text style={styles.summaryCardDetail}>Alert: {formatLabel(summary.alert)}</Text>
            ) : null}
          </View>
        </View>
      )}
    </View>
  );
}
