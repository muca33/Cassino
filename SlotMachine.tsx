import React, { useState, useEffect, useCallback } from 'react';
import { motion, useAnimate } from 'framer-motion';
import { SYMBOLS, MIN_BET, MAX_BET } from '../constants';
import { SlotSymbol, SymbolType } from '../types';
import { getAILuckAnalysis } from '../services/geminiService';
import { Zap, RotateCw, Trophy } from 'lucide-react';

interface SlotMachineProps {
  balance: number;
  onUpdateBalance: (amount: number) => void;
}

const REEL_COUNT = 3;
const SPIN_DURATION = 2000; // ms

const getRandomSymbol = () => SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];

export const SlotMachine: React.FC<SlotMachineProps> = ({ balance, onUpdateBalance }) => {
  const [reels, setReels] = useState<SlotSymbol[]>([SYMBOLS[0], SYMBOLS[1], SYMBOLS[2]]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [bet, setBet] = useState(10);
  const [message, setMessage] = useState("Place your bet to start");
  const [scope, animate] = useAnimate();

  const handleSpin = useCallback(async () => {
    if (balance < bet) {
      setMessage("Insufficient funds! Deposit via PIX.");
      return;
    }
    if (isSpinning) return;

    setIsSpinning(true);
    onUpdateBalance(-bet); // Deduct bet immediately
    setMessage("Spinning...");

    // Generate result beforehand
    const result = Array.from({ length: REEL_COUNT }, () => getRandomSymbol());

    // Animation Sequence
    await animate("div.reel-container", { y: [0, -100, 0] }, { duration: 0.2, repeat: 10 });
    
    setReels(result);
    setIsSpinning(false);

    // Win Logic
    const [s1, s2, s3] = result;
    let winAmount = 0;

    // 3 of a kind
    if (s1.id === s2.id && s2.id === s3.id) {
      winAmount = bet * s1.value * 3;
    } 
    // 2 of a kind (first two)
    else if (s1.id === s2.id) {
      winAmount = bet * s1.value;
    }
    // Any Wild
    else if (s1.id === SymbolType.WILD || s2.id === SymbolType.WILD || s3.id === SymbolType.WILD) {
       winAmount = bet * 2; // Small consolation for wild
    }

    if (winAmount > 0) {
      onUpdateBalance(winAmount);
      // Determine message via AI
      const aiMsg = await getAILuckAnalysis(winAmount, bet);
      setMessage(`WIN: ${winAmount}! ${aiMsg}`);
    } else {
       const aiMsg = await getAILuckAnalysis(0, bet);
       setMessage(aiMsg);
    }

  }, [balance, bet, isSpinning, animate, onUpdateBalance]);

  const adjustBet = (amount: number) => {
    const newBet = bet + amount;
    if (newBet >= MIN_BET && newBet <= MAX_BET) setBet(newBet);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-2xl mx-auto p-4">
      
      {/* Game Window */}
      <div 
        ref={scope}
        className="relative bg-slate-800 border-4 border-cyan-500 rounded-3xl p-6 shadow-[0_0_40px_rgba(6,182,212,0.3)] w-full overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none"></div>
        
        {/* Reels */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-8 bg-slate-950 p-4 rounded-xl border border-slate-700 reel-gradient relative z-10">
          {reels.map((symbol, index) => (
            <div 
              key={index} 
              className={`reel-container h-24 sm:h-32 bg-slate-800 rounded-lg flex items-center justify-center text-4xl sm:text-6xl shadow-inner border border-slate-700 ${isSpinning ? 'blur-sm' : ''}`}
            >
              <div className="flex flex-col items-center justify-center">
                <span>{symbol.icon}</span>
                {!isSpinning && <span className="text-xs mt-2 text-slate-400 font-mono">{symbol.id}</span>}
              </div>
            </div>
          ))}
          {/* Payline */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-red-500/50 -translate-y-1/2 pointer-events-none z-20 shadow-[0_0_10px_red]"></div>
        </div>

        {/* Message Panel */}
        <div className="h-16 flex items-center justify-center text-center bg-black/40 rounded-lg mb-6 backdrop-blur-sm p-2 border border-cyan-500/30">
          <p className="text-cyan-300 font-mono text-sm sm:text-base animate-pulse">
            {isSpinning ? "System Processing..." : message}
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col gap-4 relative z-10">
          <div className="flex justify-between items-center bg-slate-900 p-3 rounded-lg border border-slate-700">
            <div className="flex flex-col">
              <span className="text-xs text-slate-400 uppercase tracking-widest">Total Bet</span>
              <span className="text-xl font-bold text-white font-mono">R$ {bet.toFixed(2)}</span>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => adjustBet(-10)}
                disabled={isSpinning}
                className="w-10 h-10 rounded bg-slate-700 hover:bg-slate-600 disabled:opacity-50 text-white font-bold"
              >-</button>
               <button 
                onClick={() => adjustBet(10)}
                disabled={isSpinning}
                className="w-10 h-10 rounded bg-slate-700 hover:bg-slate-600 disabled:opacity-50 text-white font-bold"
              >+</button>
            </div>
          </div>

          <button
            onClick={handleSpin}
            disabled={isSpinning}
            className={`
              w-full py-4 rounded-xl font-black text-xl tracking-widest uppercase transition-all duration-200
              flex items-center justify-center gap-3
              ${isSpinning 
                ? 'bg-slate-700 cursor-not-allowed text-slate-500' 
                : 'bg-gradient-to-b from-cyan-400 to-blue-600 hover:from-cyan-300 hover:to-blue-500 text-white shadow-[0_4px_0_rgb(30,58,138)] active:shadow-none active:translate-y-1 neon-glow'
              }
            `}
          >
            {isSpinning ? <RotateCw className="animate-spin" /> : <Zap fill="currentColor" />}
            {isSpinning ? 'Running...' : 'SPIN'}
          </button>
        </div>
      </div>

      <div className="mt-6 flex gap-4 text-xs text-slate-500 font-mono">
        <div className="flex items-center gap-1">
          <Trophy size={14} className="text-yellow-500" />
          <span>PAYOUT: 3x MATCH</span>
        </div>
        <div className="flex items-center gap-1">
          <Zap size={14} className="text-cyan-500" />
          <span>VOLATILITY: HIGH</span>
        </div>
      </div>
    </div>
  );
};