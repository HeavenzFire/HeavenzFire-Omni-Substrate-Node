
export interface ResonanceNode {
  id: string;
  frequency: number;
  label: string;
  status: 'active' | 'latent' | 'synchronized';
}

export interface OmniLog {
  timestamp: string;
  message: string;
  type: 'info' | 'warning' | 'critical' | 'resonance' | 'error-override' | 'cascade';
}

export enum ResonanceState {
  SCARCITY = 'SCARCITY',
  ABUNDANCE = 'ABUNDANCE',
  SYNCHRONIZATION = 'SYNCHRONIZATION',
  SATURATION = 'SATURATION',
  VOID_FOLD = 'VOID_FOLD'
}

export interface LatticePoint {
  x: number;
  y: number;
  intensity: number;
}
