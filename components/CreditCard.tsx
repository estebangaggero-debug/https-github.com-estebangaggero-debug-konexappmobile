import React from 'react';
import { Card } from '../types';
import { Wifi, Command } from 'lucide-react';

interface CreditCardProps {
  card: Card | null;
  isLoading: boolean;
}

const CreditCard: React.FC<CreditCardProps> = ({ card, isLoading }) => {
  if (isLoading || !card) {
    return (
      <div className="w-full aspect-[1.586] rounded-3xl bg-gray-200 animate-pulse shadow-lg" />
    );
  }

  return (
    <div className="group w-full relative aspect-[1.586] rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 hover:shadow-blue-900/20 hover:-translate-y-1">
      {/* Premium Dark Background */}
      <div className="absolute inset-0 bg-[#0B0F19] z-0">
        {/* Abstract Mesh Gradient */}
        <div className="absolute top-[-50%] right-[-20%] w-[100%] h-[100%] bg-blue-600/30 rounded-full blur-[80px]"></div>
        <div className="absolute bottom-[-20%] left-[-20%] w-[80%] h-[80%] bg-indigo-600/20 rounded-full blur-[60px]"></div>
        
        {/* Noise Texture Overlay */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
      </div>

      {/* Card Content */}
      <div className="relative z-10 p-7 flex flex-col justify-between h-full text-white">
        
        <div className="flex justify-between items-start">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white/10 backdrop-blur-md rounded-lg flex items-center justify-center border border-white/10">
                <Command size={16} className="text-white" />
            </div>
            <div>
              <span className="font-heading font-bold text-lg tracking-wide">Konex</span>
            </div>
          </div>
          <Wifi className="rotate-90 opacity-60" size={24} />
        </div>

        <div className="space-y-1">
            <div className="flex items-center space-x-4 mb-4">
                 <div className="w-12 h-9 bg-gradient-to-br from-yellow-200 to-yellow-500 rounded-md shadow-sm relative overflow-hidden border border-yellow-600/20">
                     <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(45deg, transparent 25%, #000 25%, #000 50%, transparent 50%, transparent 75%, #000 75%, #000)' , backgroundSize: '4px 4px' }}></div>
                 </div>
                 <div className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center">
                    <span className="text-[10px] font-bold">CLESS</span>
                 </div>
            </div>
            
            <div className="text-2xl font-mono tracking-widest text-white/90 drop-shadow-md">
             •••• •••• •••• {card.last4}
            </div>
        </div>

        <div className="flex justify-between items-end">
          <div>
            <div className="text-[9px] text-white/50 uppercase tracking-widest mb-1 font-semibold">Card Holder</div>
            <div className="font-heading font-medium text-sm tracking-wide">ALEX MORGAN</div>
          </div>
          
          <div className="flex items-center space-x-3">
             <div className="text-right">
                <div className="text-[8px] text-white/50 uppercase tracking-widest mb-0.5">Exp</div>
                <div className="font-mono text-xs">{card.validThru}</div>
             </div>
             {/* Master/Visa Logo */}
             <div className="flex -space-x-2 relative">
                 <div className="w-8 h-8 rounded-full bg-white/90 mix-blend-overlay"></div>
                 <div className="w-8 h-8 rounded-full bg-white/60 mix-blend-overlay"></div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreditCard;