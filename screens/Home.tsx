import React from 'react';
import { Card, Transaction, UserProfile, AppNotification, AppScreen } from '../types';
import CreditCard from '../components/CreditCard';
import { Plus, ArrowUpRight, ShieldCheck, Bell, MoreHorizontal } from 'lucide-react';

interface HomeProps {
  user: UserProfile | null;
  card: Card | null;
  transactions: Transaction[];
  notifications: AppNotification[];
  loading: boolean;
  onNavigate: (screen: AppScreen) => void;
}

const Home: React.FC<HomeProps> = ({ user, card, transactions, notifications, loading, onNavigate }) => {
  const recentTransactions = transactions.slice(0, 4);
  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="p-6 space-y-8 pt-12 bg-gradient-to-b from-[#F2F4F7] to-[#F8F9FA]">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-4">
          {loading ? (
            <div className="w-12 h-12 rounded-full bg-gray-200 animate-pulse" />
          ) : (
            <div className="relative">
                <img 
                src={user?.avatarUrl || `https://ui-avatars.com/api/?name=${user?.fullName}`} 
                alt="Profile" 
                className="w-12 h-12 rounded-full border-2 border-white shadow-sm object-cover"
                />
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
          )}
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Hello,</p>
            {loading ? (
               <div className="h-6 w-24 bg-gray-200 rounded animate-pulse mt-1" />
            ) : (
              <h1 className="text-xl font-bold text-gray-900 font-heading">{user?.fullName.split(' ')[0]}</h1>
            )}
          </div>
        </div>
        
        {/* Notification Bell */}
        <button 
          onClick={() => onNavigate(AppScreen.NOTIFICATIONS)}
          className="relative p-3 bg-white rounded-full text-gray-600 shadow-sm border border-gray-100 hover:bg-gray-50 active:scale-95 transition-all"
        >
          <Bell size={20} />
          {unreadCount > 0 && (
            <span className="absolute top-2 right-2.5 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full flex items-center justify-center"></span>
          )}
        </button>
      </div>

      {/* Balance Section */}
      <div className="space-y-5">
        <div className="flex flex-col">
            <span className="text-sm font-medium text-gray-500 mb-1">Total Balance</span>
            {loading ? (
                <div className="h-12 w-48 bg-gray-200 rounded animate-pulse" />
            ) : (
                <div className="flex items-baseline space-x-1">
                    <span className="text-2xl font-bold text-gray-400 font-heading">$</span>
                    <h2 className="text-5xl font-extrabold text-gray-900 tracking-tight font-heading">
                        {Math.floor(card?.balance || 0).toLocaleString()}
                        <span className="text-3xl text-gray-400">.{(card?.balance || 0).toFixed(2).split('.')[1]}</span>
                    </h2>
                </div>
            )}
        </div>
        
        {/* Card Visual */}
        <CreditCard card={card} isLoading={loading} />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-3 gap-4">
        {[
            { icon: Plus, label: 'Top Up', color: 'text-blue-600', bg: 'bg-blue-50' },
            { icon: ArrowUpRight, label: 'Send', color: 'text-purple-600', bg: 'bg-purple-50' },
            { icon: MoreHorizontal, label: 'More', color: 'text-gray-600', bg: 'bg-gray-50' },
        ].map((action, idx) => (
             <button key={idx} className="group flex flex-col items-center justify-center p-4 bg-white rounded-2xl shadow-sm border border-gray-100/50 hover:shadow-md hover:border-blue-100 transition-all active:scale-95">
                <div className={`w-12 h-12 rounded-full ${action.bg} ${action.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                    <action.icon size={22} strokeWidth={2.5} />
                </div>
                <span className="text-xs font-bold text-gray-600 font-heading">{action.label}</span>
            </button>
        ))}
      </div>

      {/* Recent Movements */}
      <div className="pb-4">
        <div className="flex justify-between items-center mb-5">
          <h3 className="text-lg font-bold text-gray-900 font-heading">Transactions</h3>
          <button onClick={() => onNavigate(AppScreen.HISTORY)} className="text-xs text-blue-600 font-bold bg-blue-50 px-3 py-1.5 rounded-full hover:bg-blue-100 transition-colors">View All</button>
        </div>
        
        <div className="space-y-3">
          {loading ? (
             [1,2,3].map(i => <div key={i} className="h-20 bg-gray-100 rounded-2xl animate-pulse" />)
          ) : recentTransactions.map(tx => (
            <div key={tx.id} className="group flex items-center justify-between p-4 bg-white rounded-2xl border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-md transition-all">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-[#F8F9FA] border border-gray-100 flex items-center justify-center text-xl shadow-inner">
                  {tx.category === 'food' ? '🍔' : tx.category === 'travel' ? '✈️' : tx.category === 'transport' ? '🚕' : '💼'}
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900 font-heading mb-0.5">{tx.merchantName}</p>
                  <p className="text-xs text-gray-400 font-medium">{new Date(tx.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-gray-900 font-heading">-${tx.amount.toFixed(2)}</p>
                {tx.hasTicket ? (
                     <span className="inline-flex items-center text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md mt-1">
                       <ShieldCheck size={10} className="mr-1" />
                       Receipt
                     </span>
                ) : (
                    <span className="inline-flex items-center text-[10px] font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md mt-1">
                        Missing
                    </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;