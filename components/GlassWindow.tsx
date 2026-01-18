import React from 'react';
import { Theme } from '../types';
import Sidebar from './Sidebar';
import PlayerBar from './PlayerBar';
import MainContent from './MainContent';
import { Song } from '../types';
import { Minus, Square, X } from 'lucide-react';

interface GlassWindowProps {
  theme: Theme;
}

const GlassWindow: React.FC<GlassWindowProps> = ({ theme }) => {
  const [currentSong, setCurrentSong] = React.useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = React.useState(false);

  const isDark = theme === 'dark';

  const handlePlaySong = (song: Song) => {
    setCurrentSong(song);
    setIsPlaying(true);
  };

  const togglePlay = () => setIsPlaying(!isPlaying);

  // Theme-specific styles for the "Window"
  const windowStyles = isDark 
    ? 'bg-gray-900/60 shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-white/10 text-white' 
    : 'bg-white/60 shadow-[0_20px_50px_rgba(0,0,0,0.2)] border-white/40 text-black';

  const controlBtnStyles = isDark
    ? 'hover:bg-white/10 text-white/60 hover:text-white'
    : 'hover:bg-black/5 text-black/60 hover:text-black';

  return (
    <div className={`flex flex-col w-full h-full rounded-2xl overflow-hidden border backdrop-blur-2xl relative transition-all duration-500 ${windowStyles}`}>
      
      {/* Native-style Title Bar */}
      <div className={`h-10 flex items-center justify-between px-4 select-none shrink-0 ${isDark ? 'bg-black/10' : 'bg-white/20'}`}>
        <div className="flex gap-2">
            {/* Window Controls (Left side MacOS style / or Right side Linux style? Prompt says Linux Native. GNOME is usually Right side but clean) */}
            {/* Let's put them on the right for a GNOME feel, title center */}
        </div>
        <div className={`text-xs font-medium tracking-wide opacity-50`}>GlassMusic Preview</div>
        <div className="flex items-center gap-2">
           <button className={`p-1.5 rounded-full transition-colors ${controlBtnStyles}`}><Minus size={14} /></button>
           <button className={`p-1.5 rounded-full transition-colors ${controlBtnStyles}`}><Square size={12} /></button>
           <button className={`p-1.5 rounded-full transition-colors hover:bg-red-500 hover:text-white ${controlBtnStyles}`}><X size={14} /></button>
        </div>
      </div>

      {/* Main App Area */}
      <div className="flex flex-1 overflow-hidden relative z-10">
        <Sidebar theme={theme} />
        <MainContent theme={theme} onPlaySong={handlePlaySong} />
      </div>

      {/* Player Bar */}
      <PlayerBar 
        theme={theme} 
        currentSong={currentSong} 
        isPlaying={isPlaying} 
        onTogglePlay={togglePlay} 
      />
      
      {/* Decorative Reflections/Noise */}
      <div className="absolute inset-0 pointer-events-none rounded-2xl ring-1 ring-inset ring-white/10 mix-blend-overlay"></div>
      <div className={`absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-b ${isDark ? 'from-white/5' : 'from-white/40'} to-transparent opacity-50 blur-3xl pointer-events-none -mr-20 -mt-20 rounded-full`}></div>
    </div>
  );
};

export default GlassWindow;