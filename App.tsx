import React, { useState } from 'react';
import GlassWindow from './components/GlassWindow';
import { SplitSquareHorizontal, Monitor } from 'lucide-react';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<'split' | 'single'>('split');
  
  return (
    <div className="relative w-full h-screen overflow-hidden bg-black font-sans">
      
      {/* Background Wallpaper */}
      <div className="absolute inset-0 z-0">
         {/* Using a rich, abstract gradient to simulate the desktop wallpaper described */}
         <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900"></div>
         {/* Adding some "Desktop" elements to make it feel like an OS environment */}
         <img 
            src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2970&auto=format&fit=crop" 
            alt="Wallpaper" 
            className="w-full h-full object-cover opacity-80 mix-blend-overlay"
         />
      </div>

      {/* Controls Overlay (For Demo Purposes) */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 flex gap-2 bg-black/40 backdrop-blur-md p-1.5 rounded-full border border-white/10 shadow-2xl">
        <button 
          onClick={() => setViewMode('single')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-all ${viewMode === 'single' ? 'bg-white text-black' : 'text-white hover:bg-white/10'}`}
        >
          <Monitor size={14} />
          Full Mode
        </button>
        <button 
          onClick={() => setViewMode('split')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-all ${viewMode === 'split' ? 'bg-white text-black' : 'text-white hover:bg-white/10'}`}
        >
          <SplitSquareHorizontal size={14} />
          Split Compare
        </button>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full h-full flex items-center justify-center p-8 md:p-12 lg:p-16">
        
        {viewMode === 'single' ? (
          /* Single View - Show Dark Theme by default as it usually looks cooler */
          <div className="w-full h-full max-w-[1400px] animate-fade-in">
             <GlassWindow theme="dark" />
          </div>
        ) : (
          /* Split View Container */
          <div className="w-full h-full max-w-[1800px] flex gap-8">
            {/* Left Side: Dark Glass Theme */}
            <div className="flex-1 h-full relative group">
              <div className="absolute -top-10 left-0 text-white/80 text-sm font-bold tracking-widest uppercase">Dark Glass Theme</div>
              <GlassWindow theme="dark" />
            </div>

            {/* Right Side: White Frosted Glass Theme */}
            <div className="flex-1 h-full relative group">
              <div className="absolute -top-10 left-0 text-white/80 text-sm font-bold tracking-widest uppercase">Light Frost Theme</div>
              <GlassWindow theme="light" />
            </div>
          </div>
        )}
      </div>

    </div>
  );
};

export default App;