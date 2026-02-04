import React, { useState } from 'react';
import { ChevronLeft, KeyRound, ShieldCheck, Eye, EyeOff } from 'lucide-react';

interface SecurityProps {
  onBack: () => void;
}

const Security: React.FC<SecurityProps> = ({ onBack }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="p-6 pt-12 min-h-full bg-white">
      <div className="flex items-center mb-8">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-gray-50 text-gray-500 transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-2xl font-extrabold text-gray-900 font-heading ml-2">Security</h1>
      </div>

      <div className="space-y-6">
        <div className="bg-blue-50 p-6 rounded-3xl flex items-start space-x-4 mb-8">
            <ShieldCheck className="text-blue-600 flex-shrink-0" size={24} />
            <div>
                <h3 className="font-bold text-blue-900 mb-1">Strong Security</h3>
                <p className="text-xs text-blue-700 leading-relaxed">Your account is protected with 2FA and encryption. Update your password regularly.</p>
            </div>
        </div>

        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Current Password</label>
                <div className="relative">
                    <input 
                        type={showPassword ? "text" : "password"} 
                        className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                        placeholder="••••••••"
                    />
                </div>
            </div>

             <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">New Password</label>
                <div className="relative">
                    <input 
                        type={showPassword ? "text" : "password"} 
                        className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                        placeholder="••••••••"
                    />
                    <button 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                    >
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                </div>
            </div>

            <div className="pt-8">
                <button className="w-full bg-[#0B0F19] text-white font-bold py-4 rounded-2xl shadow-xl shadow-gray-900/10 active:scale-95 transition-transform">
                    Update Password
                </button>
            </div>
        </form>

        <div className="pt-4 border-t border-gray-100">
             <button className="w-full py-4 text-red-500 font-bold text-sm flex items-center justify-center space-x-2">
                <KeyRound size={16} />
                <span>Reset Recovery Keys</span>
             </button>
        </div>
      </div>
    </div>
  );
};

export default Security;