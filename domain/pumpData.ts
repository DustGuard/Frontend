export type PumpMode = 'auto' | 'manual';

export type DustState = 'warmingUp' | 'cleanAir' | 'moderate' | 'highDust';

export type TankState = 'sensorFault' | 'low' | 'full' | 'normal';

export type PumpAlert =
  | 'sensorFault'
  | 'lowWater'
  | 'sensorWarmingUp'
  | 'mistSettleCooldown'
  | 'tankFull'
  | 'highDust'
  | 'none';

export type PumpSummary = {
  isPumpRunning: boolean;
  mode: PumpMode;
  dustLpoPercent: number;
  dustParticlesPer283Ml: number;
  dustState: DustState;
  tankState: TankState;
  totalWaterUsedLiters: number;
  totalWaterCostEtb: number;
  alert: PumpAlert;
  lastMessage: string;
};

export interface PumpDataSource {
  getPumpSummary(): Promise<PumpSummary>;
  setPumpRunning(isRunning: boolean): Promise<void>;
  setMode(mode: PumpMode): Promise<void>;
  resetTotals(): Promise<void>;
}

const fakePumpSummary: PumpSummary = {
  isPumpRunning: true,
  mode: 'auto',
  dustLpoPercent: 9.2,
  dustParticlesPer283Ml: 5320,
  dustState: 'highDust',
  tankState: 'normal',
  totalWaterUsedLiters: 123.45,
  totalWaterCostEtb: 1.85,
  alert: 'highDust',
  lastMessage: 'AUTO: High dust -> Spraying',
};

export const fakePumpDataSource: PumpDataSource = {
  async getPumpSummary() {
    return { ...fakePumpSummary };
  },

  async setPumpRunning(isRunning) {
    fakePumpSummary.mode = 'manual';

    if (isRunning && (fakePumpSummary.tankState === 'low' || fakePumpSummary.tankState === 'sensorFault')) {
      fakePumpSummary.isPumpRunning = false;
      fakePumpSummary.alert = fakePumpSummary.tankState === 'low' ? 'lowWater' : 'sensorFault';
      fakePumpSummary.lastMessage = fakePumpSummary.tankState === 'low'
        ? 'Blocked: tank water LOW'
        : 'Blocked: probe mismatch';
      return;
    }

    fakePumpSummary.isPumpRunning = isRunning;
    fakePumpSummary.alert = 'none';
    fakePumpSummary.lastMessage = isRunning
      ? 'Manual override: Pump ON'
      : 'Manual override: Pump OFF';
  },

  async setMode(mode) {
    fakePumpSummary.mode = mode;

    if (mode === 'manual') {
      fakePumpSummary.isPumpRunning = false;
      fakePumpSummary.alert = 'none';
      fakePumpSummary.lastMessage = 'Mode: MANUAL (Pump OFF)';
      return;
    }

    fakePumpSummary.alert = fakePumpSummary.dustState === 'highDust' ? 'highDust' : 'none';
    fakePumpSummary.lastMessage = 'Mode: AUTO active';
  },

  async resetTotals() {
    fakePumpSummary.totalWaterUsedLiters = 0;
    fakePumpSummary.totalWaterCostEtb = 0;
    fakePumpSummary.lastMessage = 'Volume & cost reset';
  },
};
