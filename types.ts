export enum SymbolType {
  CHERRY = 'CHERRY',
  LEMON = 'LEMON',
  DIAMOND = 'DIAMOND',
  SEVEN = 'SEVEN',
  ICE = 'ICE',
  WILD = 'WILD'
}

export interface SlotSymbol {
  id: SymbolType;
  icon: string;
  value: number;
  color: string;
}

export interface GameState {
  balance: number;
  bet: number;
  lastWin: number;
  history: string[];
}

export interface Promotion {
  id: string;
  title: string;
  description: string;
  code: string;
  bonusAmount: string;
  bgImage: string;
}

export type Screen = 'HOME' | 'SLOTS' | 'DEPOSIT' | 'PROMOS';