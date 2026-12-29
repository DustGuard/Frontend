import { createContext, useContext, useState, type ReactNode } from 'react';

export type IntensityLevel = 'Low' | 'Med' | 'High' | 'Max';

export type DeviceContextValue = {
  isSpraying: boolean;
  setIsSpraying: (value: boolean) => void;
  flowPercent: number;
  setFlowPercent: (value: number) => void;
  intensityLevel: IntensityLevel;
  setIntensityLevel: (value: IntensityLevel) => void;
};

const DeviceContext = createContext<DeviceContextValue | null>(null);

export function DeviceProvider({ children }: { children: ReactNode }) {
  const [isSpraying, setIsSpraying] = useState(false);
  const [flowPercent, setFlowPercent] = useState(80);
  const [intensityLevel, setIntensityLevel] = useState<IntensityLevel>('High');

  return (
    <DeviceContext.Provider
      value={{
        isSpraying,
        setIsSpraying,
        flowPercent,
        setFlowPercent,
        intensityLevel,
        setIntensityLevel,
      }}>
      {children}
    </DeviceContext.Provider>
  );
}

export function useDevice() {
  const context = useContext(DeviceContext);
  if (!context) throw new Error('useDevice must be used inside DeviceProvider');
  return context;
}
