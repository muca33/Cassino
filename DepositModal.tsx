import React, { useState } from 'react';
import { MOCK_PIX_KEY } from '../constants';
import { QrCode, X, CheckCircle, Wallet } from 'lucide-react';

interface DepositModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDeposit: (amount: number) => void;
}

export const DepositModal: React.FC<DepositModalProps> = ({ isOpen, onClose, onDeposit }) => {
  const [step, setStep] = useState<'AMOUNT' | 'QR' | 'SUCCESS'>('AMOUNT');
  const [amount, setAmount] = useState<string>('50');

  if (!isOpen) return null;

  const handleGeneratePix = () => {
    setStep('QR');
  };

  const handleConfirmPayment = () => {
    // Simulate API delay
    setTimeout(() => {
      setStep('SUCCESS');
      onDeposit(parseFloat(amount));
    }, 1500);
  };

  const handleClose = () => {
    setStep('AMOUNT');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-slate-900 w-full max-w-md rounded-3xl border border-slate-700 shadow-2xl overflow-hidden relative">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-slate-800 bg-slate-800/50">
          <div className="flex items-center gap-2">
            <img src="https://upload.wikimedia.org/wikipedia/commons/a/a2/Logo%E2%80%94pix_powered_by_Banco_Central_%28Brazil%2C_2020%29.svg" alt="PIX" className="h-6 opacity-90 invert" />
            <span className="font-bold text-lg text-white">Deposit</span>
          </div>
          <button onClick={handleClose} className="text-slate-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {step === 'AMOUNT' && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm text-slate-400 mb-2">Select Amount (BRL)</label>
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {['20', '50', '100'].map((val) => (
                    <button
                      key={val}
                      onClick={() => setAmount(val)}
                      className={`py-2 rounded-lg border font-bold transition-all ${amount === val ? 'bg-green-600 border-green-500 text-white' : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-500'}`}
                    >
                      R$ {val}
                    </button>
                  ))}
                </div>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">R$</span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
                  />
                </div>
              </div>
              <button 
                onClick={handleGeneratePix}
                className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <QrCode size={20} />
                Generate PIX Code
              </button>
            </div>
          )}

          {step === 'QR' && (
            <div className="flex flex-col items-center space-y-6 text-center animate-fade-in">
              <div className="p-4 bg-white rounded-xl">
                 {/* Fake QR for demo */}
                <div className="w-48 h-48 bg-slate-900 pattern-dots flex items-center justify-center relative overflow-hidden">
                    <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(MOCK_PIX_KEY)}`} alt="QR" />
                </div>
              </div>
              <div>
                <p className="text-sm text-slate-400 mb-2">Scan with your bank app or copy code</p>
                <div className="flex items-center gap-2 bg-slate-950 p-2 rounded-lg border border-slate-800">
                  <code className="text-xs text-slate-500 truncate max-w-[200px]">{MOCK_PIX_KEY}</code>
                  <button className="text-green-500 text-xs font-bold uppercase hover:underline">Copy</button>
                </div>
              </div>
              <button 
                onClick={handleConfirmPayment}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl transition-colors"
              >
                I have paid
              </button>
            </div>
          )}

          {step === 'SUCCESS' && (
            <div className="flex flex-col items-center justify-center space-y-4 py-8 animate-bounce-in">
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center text-green-500 mb-2">
                <CheckCircle size={40} />
              </div>
              <h3 className="text-2xl font-bold text-white">Deposit Successful!</h3>
              <p className="text-slate-400">R$ {parseFloat(amount).toFixed(2)} added to your demo balance.</p>
              <button 
                onClick={handleClose}
                className="mt-4 px-8 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white font-semibold"
              >
                Start Playing
              </button>
            </div>
          )}
        </div>
        
        <div className="bg-slate-950 p-3 text-center border-t border-slate-800">
          <p className="text-[10px] text-slate-600 uppercase tracking-widest">Secure 256-bit SSL Simulation</p>
        </div>
      </div>
    </div>
  );
};