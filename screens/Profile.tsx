import React from 'react';
import { AppScreen, UserProfile } from '../types';
import { LogOut, Settings, CreditCard, Bell, Lock, ChevronRight, HelpCircle } from 'lucide-react';

interface ProfileProps {
  user: UserProfile | null;
  onNavigate: (screen: AppScreen) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onNavigate }) => {
  
  const MenuItem = ({ icon: Icon, label, danger = false, onClick }: any) => (
    <button 
      onClick={onClick}
      className={`group w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors ${danger ? 'text-red-500' : 'text-gray-700'}`}
    >
      <div className="flex items-center space-x-4">
        <div className={`p-2 rounded-xl ${danger ? 'bg-red-50' : 'bg-gray-100'} group-hover:scale-105 transition-transform`}>
            <Icon size={20} className={danger ? 'text-red-500' : 'text-gray-500'} />
        </div>
        <span className="text-sm font-bold font-heading">{label}</span>
      </div>
      <ChevronRight size={16} className="text-gray-300 group-hover:text-gray-500 transition-colors" />
    </button>
  );

  return (
    <div className="min-h-full bg-[#F2F4F7]">
      {/* Header Background */}
      <div className="bg-[#0B0F19] h-48 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-indigo-600/20 rounded-full blur-3xl -ml-12 -mb-12"></div>
      </div>

      {/* Floating Profile Card */}
      <div className="px-6 relative -top-16">
        <div className="bg-white rounded-3xl shadow-xl p-6 text-center border border-gray-100/50 mb-6">
            <div className="w-24 h-24 mx-auto bg-white p-1.5 rounded-full shadow-lg -mt-16 mb-4 relative">
                <img 
                src={user?.avatarUrl} 
                className="w-full h-full rounded-full object-cover border border-gray-100"
                alt="Profile"
                />
                 <div className="absolute bottom-1 right-1 w-5 h-5 bg-green-500 border-4 border-white rounded-full"></div>
            </div>
            <h2 className="text-2xl font-extrabold text-gray-900 font-heading">{user?.fullName}</h2>
            <p className="text-blue-600 font-medium text-sm mt-1 bg-blue-50 inline-block px-3 py-1 rounded-full">{user?.department}</p>
        </div>

        {/* Settings List */}
        <div className="space-y-6">
            <div className="space-y-2">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-2">Account</h3>
                <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100/50 divide-y divide-gray-50">
                    <MenuItem 
                        icon={CreditCard} 
                        label="My Cards" 
                        onClick={() => onNavigate(AppScreen.PROFILE_CARDS)}
                    />
                    <MenuItem 
                        icon={Lock} 
                        label="Security & Privacy" 
                        onClick={() => onNavigate(AppScreen.PROFILE_SECURITY)}
                    />
                </div>
            </div>

            <div className="space-y-2">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-2">Preferences</h3>
                <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100/50 divide-y divide-gray-50">
                    <MenuItem 
                      icon={Bell} 
                      label="Notifications" 
                      onClick={() => onNavigate(AppScreen.NOTIFICATIONS)}
                    />
                    <MenuItem icon={Settings} label="App Settings" />
                    <MenuItem icon={HelpCircle} label="Help & Support" />
                </div>
            </div>

            <button className="w-full py-4 bg-white border border-red-100 text-red-500 font-bold rounded-2xl shadow-sm hover:bg-red-50 transition-colors flex items-center justify-center space-x-2">
                <LogOut size={18} />
                <span>Sign Out</span>
            </button>
            
            <p className="text-center text-[10px] text-gray-300 font-medium pb-4">Konex v1.0.0 • MVP Build</p>
        </div>
      </div>
    </div>
  );
};

export default Profile;