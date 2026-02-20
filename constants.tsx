import React from 'react';
import { SymbolType, SlotSymbol } from './types';
import { Cherry, Gem, Hexagon, Snowflake, Zap, Coins } from 'lucide-react';

export const SYMBOLS: SlotSymbol[] = [
  { id: SymbolType.CHERRY, icon: '🍒', value: 2, color: 'text-red-500' },
  { id: SymbolType.LEMON, icon: '🍋', value: 3, color: 'text-yellow-400' },
  { id: SymbolType.DIAMOND, icon: '💎', value: 5, color: 'text-cyan-400' },
  { id: SymbolType.SEVEN, icon: '7️⃣', value: 10, color: 'text-red-600' },
  { id: SymbolType.ICE, icon: '🧊', value: 15, color: 'text-blue-300' },
  { id: SymbolType.WILD, icon: '❄️', value: 50, color: 'text-white' },
];

export const INITIAL_BALANCE = 1000;
export const MIN_BET = 10;
export const MAX_BET = 500;

export const MOCK_PIX_KEY = "00020126580014BR.GOV.BCB.PIX0136123e4567-e89b-12d3-a456-426614174000520400005303986540510.005802BR5913IceVerse Demo6008Brasilia62070503***6304E2CA";