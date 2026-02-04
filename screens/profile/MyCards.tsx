import React, { useState } from 'react';
import { Card } from '../../types';
import CreditCard from '../../components/CreditCard';
import { ChevronLeft, Snowflake, CreditCard as CardIcon, Lock } from 'lucide-react';

interface MyCardsProps {
  card: Card | null;
  onBack: () => void;
}

const MyCards: React.FC<MyCardsProps> = ({ card, onBack }) => {
  const [isFrozen, setIsFrozen] = useState(card?.status === 'frozen');

  return (
    <div className="p-6 pt-12 min-h-full bg-[#F8F9FA]">
      <div className="flex items-center mb-8">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-white text-gray-500 transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-2xl font-extrabold text-gray-900 font-heading ml-2">My Cards</h1>
      </div>

      <div className="space-y-8">
        {/* Card Visualization */}
        <div className="transform scale-100 hover:scale-[1.02] transition-transform duration-300">
            <CreditCard card={card} isLoading={!card} />
        </div>

        {/* Controls */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
                        <Snowflake size={20} />
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-900">Freeze Card</h3>
                        <p className="text-xs text-gray-500">Temporarily disable transactions</p>
                    </div>
                </div>
                <button 
                  onClick={() => setIsFrozen(!isFrozen)}
                  className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${isFrozen ? 'bg-blue-600' : 'bg-gray-200'}`}
                >
                    <div className={`w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform duration-300 ${isFrozen ? 'translate-x-6' : 'translate-x-0'}`} />
                </button>
            </div>

            <hr className="border-gray-50 mb-6" />

            <div className="space-y-2">
                <button className="w-full flex items-center justify-between py-3 group">
                    <div className="flex items-center space-x-3">
                         <div className="w-10 h-10 bg-purple-50 rounded-full flex items-center justify-center text-purple-600 group-hover:scale-110 transition-transform">
                            <Lock size={20} />
                         </div>
                         <span className="font-bold text-gray-700">Change PIN</span>
                    </div>
                    <ChevronLeft size={16} className="rotate-180 text-gray-300" />
                </button>
                 <button className="w-full flex items-center justify-between py-3 group">
                    <div className="flex items-center space-x-3">
                         <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center text-red-500 group-hover:scale-110 transition-transform">
                            <CardIcon size={20} />
                         </div>
                         <span className="font-bold text-gray-700">Report Lost/Stolen</span>
                    </div>
                    <ChevronLeft size={16} className="rotate-180 text-gray-300" />
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default MyCards;