import React from 'react';
import { 
  Play, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  Repeat, 
  Shuffle, 
  List
} from 'lucide-react';
import { Theme, Song } from '../types';

interface PlayerBarProps {
  theme: Theme;
  currentSong: Song | null;
  isPlaying: boolean;
  onTogglePlay: () => void;
}

const PlayerBar: React.FC<PlayerBarProps> = ({ theme, currentSong, isPlaying, onTogglePlay }) => {
  const isDark = theme === 'dark';
  
  const textPrimary = isDark ? 'text-white' : 'text-black';
  const textSecondary = isDark ? 'text-white/60' : 'text-black/60';
  const controlColor = isDark ? 'text-white hover:text-pink-400' : 'text-black hover:text-blue-600';
  const sliderBg = isDark ? 'bg-white/20' : 'bg-black/10';
  const sliderFill = isDark ? 'bg-white' : 'bg-black';

  return (
    <div className={`h-24 w-full flex items-center justify-between px-6 border-t backdrop-blur-3xl z-20 ${isDark ? 'bg-gray-900/40 border-white/10' : 'bg-white/40 border-white/30'}`}>
      
      {/* Track Info */}
      <div className="flex items-center w-1/3 gap-4">
        {currentSong ? (
          <>
            <div className={`w-14 h-14 rounded-md shadow-lg overflow-hidden flex-shrink-0 relative group`}>
               <img src={currentSong.coverUrl} alt="Album Art" className="w-full h-full object-cover" />
               <div className="absolute inset-0 bg-black/20 hidden group-hover:flex items-center justify-center">
               </div>
            </div>
            <div className="flex flex-col truncate">
              <span className={`text-sm font-semibold truncate ${textPrimary}`}>{currentSong.title}</span>
              <span className={`text-xs truncate ${textSecondary}`}>{currentSong.artist}</span>
            </div>
          </>
        ) : (
           <div className="flex items-center gap-4 opacity-50">
             <div className={`w-14 h-14 rounded-md ${isDark ? 'bg-white/10' : 'bg-black/10'}`}></div>
             <div className="flex flex-col">
               <div className={`h-4 w-24 rounded mb-1 ${isDark ? 'bg-white/10' : 'bg-black/10'}`}></div>
               <div className={`h-3 w-16 rounded ${isDark ? 'bg-white/10' : 'bg-black/10'}`}></div>
             </div>
           </div>
        )}
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center justify-center w-1/3 gap-2">
        <div className="flex items-center gap-6">
          <Shuffle size={18} className={`${textSecondary} hover:${textPrimary} cursor-pointer transition-colors`} />
          <SkipBack size={24} className={`${controlColor} cursor-pointer transition-colors fill-current`} />
          <button 
            onClick={onTogglePlay}
            className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-95 ${isDark ? 'bg-white text-black' : 'bg-black text-white'}`}
          >
            <Play size={20} className="fill-current ml-1" />
          </button>
          <SkipForward size={24} className={`${controlColor} cursor-pointer transition-colors fill-current`} />
          <Repeat size={18} className={`${textSecondary} hover:${textPrimary} cursor-pointer transition-colors`} />
        </div>
        
        {/* Progress Bar */}
        <div className="w-full max-w-md flex items-center gap-3 text-xs font-medium">
          <span className={textSecondary}>1:12</span>
          <div className={`flex-1 h-1 rounded-full ${sliderBg} relative cursor-pointer group`}>
            <div className={`absolute top-0 left-0 h-full w-1/3 rounded-full ${sliderFill}`}></div>
            <div className={`absolute top-1/2 left-1/3 w-3 h-3 -mt-1.5 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity ${isDark ? 'bg-white' : 'bg-black'}`}></div>
          </div>
          <span className={textSecondary}>{currentSong?.duration || "3:45"}</span>
        </div>
      </div>

      {/* Volume / Extra */}
      <div className="flex items-center justify-end w-1/3 gap-4">
        <List size={20} className={`${textSecondary} hover:${textPrimary} cursor-pointer`} />
        <div className="flex items-center gap-2 group">
          <Volume2 size={20} className={`${textSecondary} group-hover:${textPrimary}`} />
          <div className={`w-24 h-1 rounded-full ${sliderBg} cursor-pointer`}>
             <div className={`h-full w-2/3 rounded-full ${sliderFill}`}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerBar;