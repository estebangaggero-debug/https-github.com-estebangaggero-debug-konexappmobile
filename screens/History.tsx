import React, { useState } from 'react';
import { Transaction } from '../types';
import { Filter, Search, SlidersHorizontal, X } from 'lucide-react';

interface HistoryProps {
  transactions: Transaction[];
}

const History: React.FC<HistoryProps> = ({ transactions }) => {
  const [filter, setFilter] = useState<'all' | 'food' | 'transport' | 'software' | 'office'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = transactions.filter(t => {
    const matchesCategory = filter === 'all' || t.category === filter;
    const matchesSearch = t.merchantName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="p-6 pt-12 min-h-full">
      <div className="flex justify-between items-end mb-6">
        <h1 className="text-3xl font-extrabold text-gray-900 font-heading">Activity</h1>
        <button className="p-2 bg-white border border-gray-200 rounded-full shadow-sm text-gray-500">
            <SlidersHorizontal size={18} />
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative mb-8 group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="text-gray-400 group-focus-within:text-blue-500 transition-colors" size={20} />
        </div>
        <input 
          type="text" 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by merchant..." 
          className="w-full pl-11 pr-10 py-4 bg-white rounded-2xl border-none shadow-[0_4px_20px_rgba(0,0,0,0.03)] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 placeholder-gray-400 transition-all"
        />
        {searchTerm && (
          <button 
            onClick={() => setSearchTerm('')}
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex space-x-3 mb-8 overflow-x-auto pb-4 scrollbar-hide -mx-6 px-6">
        {['all', 'food', 'transport', 'software', 'office'].map((cat) => (
            <button
                key={cat}
                onClick={() => setFilter(cat as any)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold capitalize whitespace-nowrap transition-all duration-300 transform active:scale-95 ${
                    filter === cat 
                    ? 'bg-gray-900 text-white shadow-lg shadow-gray-900/20' 
                    : 'bg-white text-gray-500 shadow-sm border border-gray-100 hover:bg-gray-50'
                }`}
            >
                {cat}
            </button>
        ))}
      </div>

      {/* List */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
           <div className="text-center py-10 opacity-50">
             <p className="font-heading text-gray-500">No transactions found</p>
           </div>
        ) : filtered.map(tx => (
            <div key={tx.id} className="flex flex-col p-5 bg-white rounded-3xl shadow-sm border border-gray-100/50">
                <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center space-x-4">
                        <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-lg ${
                            tx.status === 'completed' ? 'bg-blue-50/50' : 'bg-yellow-50/50'
                        }`}>
                             {tx.category === 'food' ? '🍔' : tx.category === 'travel' ? '✈️' : tx.category === 'software' ? '💻' : '🚕'}
                        </div>
                        <div>
                            <span className="font-bold text-gray-900 block font-heading">{tx.merchantName}</span>
                            <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">{tx.category}</span>
                        </div>
                    </div>
                    <span className="font-bold text-lg text-gray-900 font-heading">-${tx.amount.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between items-center border-t border-gray-50 pt-3 mt-1">
                    <span className="text-xs font-medium text-gray-400">{new Date(tx.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</span>
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wide ${
                        tx.status === 'completed' ? 'bg-gray-100 text-gray-600' : 'bg-yellow-50 text-yellow-600'
                    }`}>
                        {tx.status}
                    </span>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default History;