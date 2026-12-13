export interface EnergyOverviewAnimation {
  min_duration?: number;
  max_duration?: number;
  power?: number;
  inverted?: boolean;
}

export interface EnergyOverviewEntity {
  power: string;
  current?: string;
  voltage?: string;
  frequency?: string;
  power_factor?: string;
  name?: string;
  pinned?: boolean;
  label_trailing?: string;
  label_leading?: string;
  icon_trailing?: string;
  icon_leading?: string;
  color?: string;
  hide_below?: number;
  hide_below_signed?: boolean;
  color_thresholds?: Array<{ value: number; color: string }>;
  animation?: EnergyOverviewAnimation;
  tap_action?: { action: 'none' | 'more-info' | 'navigate'; entity?: string; navigation_path?: string };
}

export interface EnergyOverviewEntityState {
  value: number | undefined;
  unit: string;
  display: string;
  precision?: number;
}

export interface EnergyOverviewEntityUI extends Omit<EnergyOverviewEntity, 'power' | 'current' | 'voltage' | 'frequency' | 'power_factor'> {
  power: EnergyOverviewEntityState;
  current: EnergyOverviewEntityState | undefined;
  voltage: EnergyOverviewEntityState | undefined;
  frequency: EnergyOverviewEntityState | undefined;
  power_factor: EnergyOverviewEntityState | undefined;
}

export interface EnergyOverviewConfig {
  type: string;
  entities: Array<EnergyOverviewEntity>;
  title?: string;
  animation?: EnergyOverviewAnimation;
  order_by?: string;
}
