import React from 'react';
import { AppNotification } from '../types';
import { ChevronLeft, Check, AlertCircle, Info, CheckCircle2 } from 'lucide-react';

interface NotificationsProps {
  notifications: AppNotification[];
  onBack: () => void;
  onMarkAsRead: (id: string) => void;
}

const Notifications: React.FC<NotificationsProps> = ({ notifications, onBack, onMarkAsRead }) => {
  
  // Sort: Unread first, then by date (newest first)
  const sortedNotifications = [...notifications].sort((a, b) => {
    // If one is read and other is not, unread comes first
    if (a.isRead !== b.isRead) {
      return a.isRead ? 1 : -1;
    }
    // Otherwise sort by date descending
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  const getIcon = (type: string) => {
    switch (type) {
      case 'alert': return <AlertCircle size={20} className="text-amber-500" />;
      case 'success': return <CheckCircle2 size={20} className="text-emerald-500" />;
      default: return <Info size={20} className="text-blue-500" />;
    }
  };

  const getBgColor = (type: string) => {
    switch (type) {
      case 'alert': return 'bg-amber-50';
      case 'success': return 'bg-emerald-50';
      default: return 'bg-blue-50';
    }
  };

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

  return (
    <div className="p-6 pt-12 min-h-full bg-[#F2F4F7]">
      <div className="flex items-center mb-8">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-white text-gray-500 transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-2xl font-extrabold text-gray-900 font-heading ml-2">Notifications</h1>
      </div>

      <div className="space-y-3 pb-24">
        {sortedNotifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center opacity-50">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-4">
               <Info size={32} className="text-gray-400" />
            </div>
            <p className="font-heading font-semibold text-gray-500">No notifications yet</p>
          </div>
        ) : (
          sortedNotifications.map((notif) => (
            <div 
              key={notif.id} 
              onClick={() => !notif.isRead && onMarkAsRead(notif.id)}
              className={`relative flex p-4 rounded-3xl border transition-all duration-300 ${
                notif.isRead 
                  ? 'bg-[#F8F9FA] border-transparent opacity-70' 
                  : 'bg-white border-blue-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] cursor-pointer hover:shadow-md'
              }`}
            >
              {/* Status Dot for Unread */}
              {!notif.isRead && (
                <div className="absolute top-4 right-4 w-2.5 h-2.5 bg-blue-600 rounded-full animate-pulse" />
              )}

              <div className={`flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center mr-4 ${getBgColor(notif.type)}`}>
                {getIcon(notif.type)}
              </div>

              <div className="flex-1 pr-4">
                <div className="flex justify-between items-start mb-1">
                  <h3 className={`text-sm font-bold font-heading ${notif.isRead ? 'text-gray-600' : 'text-gray-900'}`}>
                    {notif.title}
                  </h3>
                </div>
                <p className={`text-xs leading-relaxed ${notif.isRead ? 'text-gray-400' : 'text-gray-600'}`}>
                  {notif.message}
                </p>
                <p className="text-[10px] font-bold text-gray-300 mt-2 uppercase tracking-wide">
                  {getTimeAgo(notif.date)}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Notifications;