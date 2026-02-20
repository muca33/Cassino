import React, { useEffect, useState } from 'react';
import { generatePromoContent } from '../services/geminiService';
import { Promotion } from '../types';
import { TicketPercent, Loader2, Copy } from 'lucide-react';

export const PromoSection: React.FC = () => {
  const [promos, setPromos] = useState<Promotion[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPromos = async () => {
      const data = await generatePromoContent();
      setPromos(data);
      setLoading(false);
    };
    fetchPromos();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-cyan-400">
        <Loader2 className="animate-spin w-10 h-10 mb-4" />
        <p className="font-mono text-sm">Consulting AI Marketing Engine...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-2 brand-font">
          Exclusive Offers
        </h2>
        <p className="text-slate-400">AI-Generated personalized bonuses for you.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {promos.map((promo) => (
          <div key={promo.id} className="group relative overflow-hidden rounded-2xl bg-slate-800 border border-slate-700 hover:border-cyan-500 transition-all duration-300 shadow-lg">
            {/* Background Image Layer */}
            <div className="h-32 w-full relative">
              <img 
                src={promo.bgImage} 
                alt={promo.title} 
                className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
              <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur px-2 py-1 rounded text-xs text-yellow-400 font-bold border border-yellow-500/30">
                {promo.bonusAmount}
              </div>
            </div>

            <div className="p-5">
              <div className="flex items-start justify-between mb-3">
                <TicketPercent className="text-cyan-400 w-6 h-6" />
                <span className="text-xs font-mono text-slate-500">LIMITED TIME</span>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-2">{promo.title}</h3>
              <p className="text-sm text-slate-400 mb-4 leading-relaxed">{promo.description}</p>

              <div className="flex items-center gap-2 bg-slate-950 p-3 rounded-lg border border-dashed border-slate-600">
                <code className="flex-1 text-center font-mono text-cyan-400 font-bold tracking-wider">
                  {promo.code}
                </code>
                <button 
                  className="p-2 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition-colors"
                  title="Copy Code"
                >
                  <Copy size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};