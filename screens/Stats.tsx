import React, { useState, useMemo } from 'react';
import { Transaction } from '../types';
import { Calendar, ChevronDown, TrendingUp } from 'lucide-react';

interface StatsProps {
  transactions: Transaction[];
}

const Stats: React.FC<StatsProps> = ({ transactions }) => {
  const [filter, setFilter] = useState<'all' | 'food' | 'transport' | 'software' | 'office'>('all');

  const filteredData = useMemo(() => {
    return transactions.filter(t => filter === 'all' || t.category === filter);
  }, [transactions, filter]);

  const totalSpent = filteredData.reduce((acc, curr) => acc + curr.amount, 0);

  // Group by category for the chart
  const categoryData = useMemo(() => {
    const groups: Record<string, number> = {};
    filteredData.forEach(t => {
      groups[t.category] = (groups[t.category] || 0) + t.amount;
    });

    const colors: Record<string, string> = {
      food: '#F59E0B',      // Amber
      transport: '#3B82F6', // Blue
      software: '#8B5CF6',  // Violet
      office: '#10B981',    // Emerald
      travel: '#EF4444'     // Red
    };

    return Object.entries(groups).map(([name, value]) => ({
      name,
      value,
      percentage: (value / totalSpent) * 100,
      color: colors[name] || '#9CA3AF'
    })).sort((a, b) => b.value - a.value);
  }, [filteredData, totalSpent]);

  // SVG Chart Logic
  let cumulativePercent = 0;
  
  const getCoordinatesForPercent = (percent: number) => {
    const x = Math.cos(2 * Math.PI * percent);
    const y = Math.sin(2 * Math.PI * percent);
    return [x, y];
  };

  return (
    <div className="p-6 pt-12 min-h-full">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-extrabold text-gray-900 font-heading">Statistics</h1>
        <button className="flex items-center space-x-1 bg-white border border-gray-200 px-3 py-1.5 rounded-full shadow-sm text-xs font-bold text-gray-600">
           <Calendar size={14} />
           <span>This Month</span>
           <ChevronDown size={14} />
        </button>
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

      {/* Chart Section */}
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100/50 p-8 mb-8 relative overflow-hidden">
        <div className="flex justify-center items-center relative z-10">
            {/* Donut Chart */}
            <div className="w-64 h-64 relative">
                <svg viewBox="-1 -1 2 2" className="transform -rotate-90 w-full h-full">
                    {categoryData.length > 0 ? categoryData.map((slice, i) => {
                        const start = cumulativePercent;
                        cumulativePercent += slice.percentage / 100;
                        const end = cumulativePercent;
                        
                        // Handle single item 100% case
                        if (slice.percentage === 100) {
                             return <circle key={i} cx="0" cy="0" r="0.8" fill="none" stroke={slice.color} strokeWidth="0.3" />;
                        }

                        const [startX, startY] = getCoordinatesForPercent(start);
                        const [endX, endY] = getCoordinatesForPercent(end);
                        const largeArcFlag = slice.percentage > 50 ? 1 : 0;
                        
                        const pathData = [
                            `M ${startX} ${startY}`,
                            `A 1 1 0 ${largeArcFlag} 1 ${endX} ${endY}`
                        ].join(' ');

                        return (
                            <path 
                                key={i} 
                                d={pathData} 
                                fill="none" 
                                stroke={slice.color} 
                                strokeWidth="0.3" 
                                className="transition-all duration-500 hover:opacity-80 hover:stroke-[0.35]"
                            />
                        );
                    }) : (
                        <circle cx="0" cy="0" r="0.8" fill="none" stroke="#F3F4F6" strokeWidth="0.3" />
                    )}
                </svg>
                {/* Center Text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-sm text-gray-400 font-medium mb-1">Total Spent</span>
                    <span className="text-3xl font-extrabold text-gray-900 font-heading tracking-tight">
                        ${totalSpent.toLocaleString()}
                    </span>
                </div>
            </div>
        </div>
      </div>

      {/* Breakdown List */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2 mb-2">
            <TrendingUp size={20} className="text-gray-900" />
            <h2 className="text-lg font-bold text-gray-900 font-heading">Breakdown</h2>
        </div>
        
        {categoryData.map((cat, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 bg-white rounded-2xl border border-gray-100 shadow-sm">
                <div className="flex items-center space-x-3">
                    <div className="w-3 h-10 rounded-full" style={{ backgroundColor: cat.color }}></div>
                    <div>
                        <p className="font-bold text-gray-900 capitalize font-heading">{cat.name}</p>
                        <p className="text-xs text-gray-400 font-medium">{cat.percentage.toFixed(1)}%</p>
                    </div>
                </div>
                <span className="font-bold text-gray-900 font-heading">-${cat.value.toFixed(2)}</span>
            </div>
        ))}

        {categoryData.length === 0 && (
             <div className="text-center py-6 text-gray-400">No data for selected filter</div>
        )}
      </div>
    </div>
  );
};

export default Stats;