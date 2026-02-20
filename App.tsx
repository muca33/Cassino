import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { SlotMachine } from './components/SlotMachine';
import { PromoSection } from './components/PromoSection';
import { DepositModal } from './components/DepositModal';
import { INITIAL_BALANCE } from './constants';
import { Screen } from './types';
import { Wallet, Gift, Home, Gamepad2, Info } from 'lucide-react';

const App: React.FC = () => {
  const [balance, setBalance] = useState(INITIAL_BALANCE);
  const [currentScreen, setCurrentScreen] = useState<Screen>('HOME');
  const [isDepositOpen, setIsDepositOpen] = useState(false);

  const handleUpdateBalance = (amount: number) => {
    setBalance(prev => Math.max(0, prev + amount));
  };

  const NavButton = ({ screen, icon: Icon, label }: { screen: Screen, icon: any, label: string }) => (
    <button
      onClick={() => setCurrentScreen(screen)}
      className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all ${
        currentScreen === screen ? 'text-cyan-400 bg-cyan-950/30' : 'text-slate-400 hover:text-white'
      }`}
    >
      <Icon size={24} />
      <span className="text-[10px] font-bold tracking-wider">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-900 text-white pb-20">
      
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 p-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2" onClick={() => setCurrentScreen('HOME')}>
             <div className="w-8 h-8 bg-gradient-to-tr from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center transform rotate-3">
               <span className="text-white font-bold text-lg">I</span>
             </div>
             <h1 className="text-xl font-bold brand-font tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 cursor-pointer">
               ICE<span className="text-cyan-400">VERSE</span>
             </h1>
          </div>

          <div 
            onClick={() => setIsDepositOpen(true)}
            className="flex items-center gap-3 bg-slate-800 pl-4 pr-1 py-1 rounded-full border border-slate-700 hover:border-cyan-500 cursor-pointer transition-all group"
          >
            <div className="flex flex-col items-end leading-none mr-2">
              <span className="text-[10px] text-slate-400">BALANCE</span>
              <span className="font-mono font-bold text-cyan-400">R$ {balance.toFixed(2)}</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center group-hover:bg-green-500 text-white">
              <span className="font-bold text-lg">+</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto p-4 pt-6">
        {currentScreen === 'HOME' && (
          <div className="space-y-12 animate-fade-in">
            {/* Hero Section */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-900 to-slate-900 border border-slate-700 shadow-2xl">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
              <div className="relative z-10 p-8 md:p-12 text-center">
                <h2 className="text-4xl md:text-5xl font-black mb-4 brand-font leading-tight">
                  THE COLDEST <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-500 neon-glow">WINS IN BRAZIL</span>
                </h2>
                <p className="text-slate-300 mb-8 max-w-lg mx-auto">
                  Experience the thrill of the IceVerse. Instant deposits via PIX, AI-powered rewards, and lightning fast withdrawals.
                </p>
                <button 
                  onClick={() => setCurrentScreen('SLOTS')}
                  className="px-8 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold rounded-full text-lg shadow-[0_0_20px_rgba(6,182,212,0.6)] transition-all transform hover:scale-105"
                >
                  PLAY NOW
                </button>
              </div>
            </div>

            {/* Quick Stats/Features */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'RTP', val: '98.5%', sub: 'Verified' },
                { label: 'Jackpot', val: 'R$ 1.2M', sub: 'Progressive' },
                { label: 'Withdrawal', val: 'Instant', sub: 'Via PIX' },
                { label: 'Players', val: '24k+', sub: 'Online' },
              ].map((stat, i) => (
                <div key={i} className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 text-center">
                  <div className="text-cyan-400 font-black text-xl md:text-2xl font-mono">{stat.val}</div>
                  <div className="text-white font-bold text-sm">{stat.label}</div>
                  <div className="text-slate-500 text-xs">{stat.sub}</div>
                </div>
              ))}
            </div>

            {/* Teaser for Slots */}
             <div onClick={() => setCurrentScreen('SLOTS')} className="cursor-pointer group">
                <div className="flex justify-between items-end mb-4">
                    <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                        <Gamepad2 className="text-cyan-400"/> Popular Games
                    </h3>
                    <span className="text-cyan-400 text-sm group-hover:underline">View All</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div className="h-40 rounded-xl bg-slate-800 border border-slate-700 relative overflow-hidden group-hover:border-cyan-500 transition-colors">
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1596838132731-3301c3fd4317?auto=format&fit=crop&q=80')] bg-cover opacity-50"></div>
                        <div className="absolute bottom-0 left-0 p-4 w-full bg-gradient-to-t from-black to-transparent">
                            <h4 className="font-bold text-lg">Neon Freeze Slots</h4>
                            <p className="text-xs text-slate-300">High Volatility</p>
                        </div>
                     </div>
                      <div className="h-40 rounded-xl bg-slate-800 border border-slate-700 relative overflow-hidden group-hover:border-cyan-500 transition-colors">
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1605806616949-1e87b487bc2a?auto=format&fit=crop&q=80')] bg-cover opacity-50"></div>
                         <div className="absolute bottom-0 left-0 p-4 w-full bg-gradient-to-t from-black to-transparent">
                            <h4 className="font-bold text-lg">Cyber Roulette</h4>
                            <p className="text-xs text-slate-300">Live Dealer</p>
                        </div>
                     </div>
                </div>
             </div>
          </div>
        )}

        {currentScreen === 'SLOTS' && (
          <div className="animate-fade-in">
             <div className="mb-6 flex items-center gap-2 text-slate-400 text-sm cursor-pointer hover:text-white" onClick={() => setCurrentScreen('HOME')}>
                <span>&larr; Back to Lobby</span>
             </div>
            <SlotMachine balance={balance} onUpdateBalance={handleUpdateBalance} />
            <div className="mt-8 p-4 bg-slate-800/50 rounded-xl border border-slate-700 text-xs text-slate-400 text-center">
              <p>Demo Mode: Wins are simulated. No real money is awarded.</p>
              <p className="mt-1">RNG powered by client-side Math.random() for demonstration.</p>
            </div>
          </div>
        )}

        {currentScreen === 'PROMOS' && (
          <PromoSection />
        )}
      </main>

      {/* Bottom Navigation (Mobile Friendly) */}
      <nav className="fixed bottom-0 left-0 w-full bg-slate-900 border-t border-slate-800 p-2 z-50">
        <div className="max-w-md mx-auto grid grid-cols-4 gap-2">
          <NavButton screen="HOME" icon={Home} label="LOBBY" />
          <NavButton screen="SLOTS" icon={Gamepad2} label="GAMES" />
          <NavButton screen="PROMOS" icon={Gift} label="PROMOS" />
          <button
             onClick={() => setIsDepositOpen(true)}
             className="flex flex-col items-center gap-1 p-2 rounded-lg text-green-400 hover:text-green-300 hover:bg-green-900/20 transition-all"
           >
             <Wallet size={24} />
             <span className="text-[10px] font-bold tracking-wider">DEPOSIT</span>
           </button>
        </div>
      </nav>

      <DepositModal 
        isOpen={isDepositOpen} 
        onClose={() => setIsDepositOpen(false)} 
        onDeposit={handleUpdateBalance}
      />
    </div>
  );
};

const rootElement = document.getElementById('root');
if (rootElement) {
  const root = createRoot(rootElement);
  root.render(<App />);
}