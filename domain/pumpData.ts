export type DailyWaterUsage = {
  dayLabel: string;
  litersUsed: number;
};

export type PumpSummary = {
  remainingWaterLiters: number;
  tankCapacityLiters: number;
  todayWaterUsedLiters: number;
  dailyWaterLimitLiters: number;
  weeklyWaterUsage: DailyWaterUsage[];
  monthlyWaterUsedLiters: number;
};

export interface PumpDataSource {
  getPumpSummary(): Promise<PumpSummary>;
}

const fakePumpSummary: PumpSummary = {
  remainingWaterLiters: 780,
  tankCapacityLiters: 1000,
  todayWaterUsedLiters: 480,
  dailyWaterLimitLiters: 1000,
  weeklyWaterUsage: [
    { dayLabel: 'Mon', litersUsed: 420 },
    { dayLabel: 'Tue', litersUsed: 510 },
    { dayLabel: 'Wed', litersUsed: 460 },
    { dayLabel: 'Thu', litersUsed: 580 },
    { dayLabel: 'Fri', litersUsed: 430 },
    { dayLabel: 'Sat', litersUsed: 390 },
    { dayLabel: 'Sun', litersUsed: 330 },
  ],
  monthlyWaterUsedLiters: 12340,
};

export const fakePumpDataSource: PumpDataSource = {
  async getPumpSummary() {
    return {
      ...fakePumpSummary,
      weeklyWaterUsage: fakePumpSummary.weeklyWaterUsage.map((day) => ({ ...day })),
    };
  },
};
