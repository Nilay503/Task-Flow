import React, { useState, useEffect } from 'react';
import { Smartphone, Monitor, Wifi, Battery, Signal } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface MobileFrameProps {
  children: React.ReactNode;
  isMobileMode: boolean;
  onToggleMobileMode: () => void;
}

export const MobileFrame: React.FC<MobileFrameProps> = ({
  children,
  isMobileMode,
  onToggleMobileMode,
}) => {
  const { themeMode } = useAuth();
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateClock();
    const timer = setInterval(updateClock, 10000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      themeMode === 'light' ? 'bg-slate-200/70 text-slate-900' : 'bg-[#05070e] text-slate-100'
    }`}>
      
      {/* Top Floating View Toggle Banner */}
      <div className="fixed top-3 left-1/2 -translate-x-1/2 z-50 flex items-center space-x-1 bg-slate-900/90 text-white p-1.5 rounded-full border border-slate-700/80 shadow-2xl backdrop-blur-xl">
        <button
          onClick={() => isMobileMode && onToggleMobileMode()}
          className={`px-3.5 py-1.5 rounded-full text-xs font-black transition flex items-center space-x-1.5 ${
            !isMobileMode
              ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md glow-indigo'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Monitor className="w-3.5 h-3.5" />
          <span>Fullscreen Web</span>
        </button>

        <button
          onClick={() => !isMobileMode && onToggleMobileMode()}
          className={`px-3.5 py-1.5 rounded-full text-xs font-black transition flex items-center space-x-1.5 ${
            isMobileMode
              ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md glow-indigo'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Smartphone className="w-3.5 h-3.5 text-amber-400" />
          <span>Android Frame View</span>
        </button>
      </div>

      {!isMobileMode ? (
        <div className="pt-12 min-h-screen">{children}</div>
      ) : (
        <div className="min-h-screen pt-16 pb-12 flex items-center justify-center p-2 sm:p-6 overflow-hidden">
          
          {/* Android Smartphone Device Container */}
          <div className="relative w-full max-w-[390px] h-[820px] bg-slate-950 rounded-[48px] p-3 border-[6px] border-slate-800 shadow-2xl shadow-indigo-500/20 ring-1 ring-slate-700/60 flex flex-col overflow-hidden transition-all duration-300">
            
            {/* Side Volume Buttons (Visual Details) */}
            <div className="absolute -left-3 top-28 w-1 h-12 bg-slate-700 rounded-l-md" />
            <div className="absolute -left-3 top-44 w-1 h-12 bg-slate-700 rounded-l-md" />
            <div className="absolute -right-3 top-36 w-1 h-16 bg-slate-700 rounded-r-md" />

            {/* Speaker Earpiece & Punch Hole Camera */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 flex items-center space-x-2">
              <div className="w-12 h-1 bg-slate-800 rounded-full" />
              <div className="w-3.5 h-3.5 bg-black rounded-full border border-slate-800 flex items-center justify-center">
                <div className="w-1 h-1 bg-slate-900 rounded-full" />
              </div>
            </div>

            {/* Android Status Bar */}
            <div className="w-full pt-4 pb-2 px-5 flex items-center justify-between text-[11px] text-slate-300 font-mono select-none z-40 bg-[#090d16]/95 backdrop-blur-md border-b border-slate-800/60">
              <span className="font-bold">{currentTime || '09:41'}</span>
              <div className="flex items-center space-x-1.5 text-slate-300">
                <span className="text-[9px] font-bold text-emerald-400">5G</span>
                <Signal className="w-3 h-3 text-slate-300" />
                <Wifi className="w-3 h-3 text-slate-300" />
                <Battery className="w-3.5 h-3.5 text-emerald-400" />
              </div>
            </div>

            {/* Inner Screen View */}
            <div className="flex-1 overflow-y-auto custom-scrollbar rounded-b-[36px] bg-[#090d16]">
              {children}
            </div>

            {/* Android Home Gesture Indicator */}
            <div className="w-full py-2 bg-[#090d16] flex justify-center z-40 border-t border-slate-900">
              <div className="w-28 h-1 bg-slate-600 rounded-full" />
            </div>

          </div>

        </div>
      )}

    </div>
  );
};

