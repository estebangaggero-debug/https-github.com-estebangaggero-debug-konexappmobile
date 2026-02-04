import React from 'react';
import { Home, PieChart, Camera, User, FileText } from 'lucide-react';
import { AppScreen } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentScreen: AppScreen;
  onNavigate: (screen: AppScreen) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentScreen, onNavigate }) => {
  
  const navItemClass = (screen: AppScreen) => 
    `flex flex-col items-center justify-center w-full h-full space-y-1 transition-all duration-300 ${
      currentScreen === screen || (screen === AppScreen.PROFILE && [AppScreen.PROFILE_CARDS, AppScreen.PROFILE_SECURITY].includes(currentScreen))
        ? 'text-blue-600 scale-105' 
        : 'text-gray-400 hover:text-gray-600'
    }`;

  return (
    <div className="min-h-screen bg-[#F2F4F7] flex justify-center font-sans">
      {/* Mobile Container Simulator */}
      <div className="w-full max-w-md bg-[#F8F9FA] min-h-screen shadow-2xl relative flex flex-col overflow-hidden">
        
        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto pb-28 scroll-smooth no-scrollbar">
          {children}
        </main>

        {/* Bottom Navigation (Glassmorphism) */}
        <nav className="absolute bottom-0 left-0 right-0 h-24 glass-panel border-t border-white/50 flex justify-around items-start pt-4 px-4 z-50 shadow-[0_-5px_20px_rgba(0,0,0,0.03)]">
          <button onClick={() => onNavigate(AppScreen.HOME)} className={navItemClass(AppScreen.HOME)}>
            <Home size={24} strokeWidth={currentScreen === AppScreen.HOME ? 2.5 : 2} />
            <span className="text-[10px] font-semibold mt-1">Home</span>
          </button>
          
          <button onClick={() => onNavigate(AppScreen.HISTORY)} className={navItemClass(AppScreen.HISTORY)}>
            <FileText size={24} strokeWidth={currentScreen === AppScreen.HISTORY ? 2.5 : 2} />
            <span className="text-[10px] font-semibold mt-1">History</span>
          </button>

          {/* Floating Action Button for Scan */}
          <div className="relative -top-10 group">
            <button 
              onClick={() => onNavigate(AppScreen.SCAN)}
              className="flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-tr from-blue-600 to-blue-500 text-white shadow-xl shadow-blue-600/40 transform transition-all duration-300 group-active:scale-95 border-4 border-[#F8F9FA]"
            >
              <Camera size={28} />
            </button>
          </div>

          <button onClick={() => onNavigate(AppScreen.STATS)} className={navItemClass(AppScreen.STATS)}>
            <PieChart size={24} strokeWidth={currentScreen === AppScreen.STATS ? 2.5 : 2} />
            <span className="text-[10px] font-semibold mt-1">Stats</span>
          </button>

          <button onClick={() => onNavigate(AppScreen.PROFILE)} className={navItemClass(AppScreen.PROFILE)}>
            <User size={24} strokeWidth={currentScreen === AppScreen.PROFILE || [AppScreen.PROFILE_CARDS, AppScreen.PROFILE_SECURITY].includes(currentScreen) ? 2.5 : 2} />
            <span className="text-[10px] font-semibold mt-1">Profile</span>
          </button>
        </nav>
      </div>
    </div>
  );
};

export default Layout;