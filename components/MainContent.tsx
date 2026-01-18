import React, { useState } from 'react';
import { Theme, Album, Song } from '../types';
import { Play, Sparkles } from 'lucide-react';
import { getMusicRecommendations } from '../services/geminiService';

interface MainContentProps {
  theme: Theme;
  onPlaySong: (song: Song) => void;
}

const ALBUMS: Album[] = [
  { id: '1', title: 'Midnight Memories', artist: 'One Direction', year: 2013, coverUrl: 'https://picsum.photos/300/300?random=1' },
  { id: '2', title: 'After Hours', artist: 'The Weeknd', year: 2020, coverUrl: 'https://picsum.photos/300/300?random=2' },
  { id: '3', title: 'Future Nostalgia', artist: 'Dua Lipa', year: 2020, coverUrl: 'https://picsum.photos/300/300?random=3' },
  { id: '4', title: 'Random Access Memories', artist: 'Daft Punk', year: 2013, coverUrl: 'https://picsum.photos/300/300?random=4' },
  { id: '5', title: 'Currents', artist: 'Tame Impala', year: 2015, coverUrl: 'https://picsum.photos/300/300?random=5' },
  { id: '6', title: 'Melodrama', artist: 'Lorde', year: 2017, coverUrl: 'https://picsum.photos/300/300?random=6' },
  { id: '7', title: 'Fine Line', artist: 'Harry Styles', year: 2019, coverUrl: 'https://picsum.photos/300/300?random=7' },
  { id: '8', title: 'Happier Than Ever', artist: 'Billie Eilish', year: 2021, coverUrl: 'https://picsum.photos/300/300?random=8' },
];

const MainContent: React.FC<MainContentProps> = ({ theme, onPlaySong }) => {
  const isDark = theme === 'dark';
  const [showAiModal, setShowAiModal] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const textPrimary = isDark ? 'text-white' : 'text-black';
  const textSecondary = isDark ? 'text-white/60' : 'text-black/60';
  const cardHoverBg = isDark ? 'hover:bg-white/5' : 'hover:bg-black/5';

  const handleAiSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;
    
    setIsLoading(true);
    setAiResponse(null);
    try {
      const result = await getMusicRecommendations(aiPrompt);
      setAiResponse(result);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar p-8 relative">
      {/* Header Banner */}
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className={`text-4xl font-bold mb-2 ${textPrimary}`}>Listen Now</h1>
          <p className={textSecondary}>Top picks for you based on your listening history.</p>
        </div>
        <button 
          onClick={() => setShowAiModal(true)}
          className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all shadow-lg hover:scale-105 active:scale-95
          ${isDark ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white' : 'bg-gradient-to-r from-blue-400 to-cyan-500 text-white'}`}
        >
          <Sparkles size={16} />
          <span>Ask AI DJ</span>
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pb-24">
        {ALBUMS.map((album) => (
          <div 
            key={album.id} 
            className={`group p-4 rounded-xl transition-all duration-300 cursor-pointer ${cardHoverBg}`}
            onClick={() => onPlaySong({ 
              id: album.id, 
              title: `Track from ${album.title}`, 
              artist: album.artist, 
              album: album.title, 
              coverUrl: album.coverUrl,
              duration: '3:42'
            })}
          >
            <div className="relative aspect-square mb-4 rounded-lg overflow-hidden shadow-lg group-hover:shadow-xl transition-shadow">
              <img src={album.coverUrl} alt={album.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className={`absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]`}>
                 <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black pl-1 shadow-2xl transform scale-50 group-hover:scale-100 transition-transform duration-300">
                    <Play size={24} className="fill-current" />
                 </div>
              </div>
            </div>
            <h3 className={`font-bold truncate mb-1 ${textPrimary}`}>{album.title}</h3>
            <p className={`text-sm truncate ${textSecondary}`}>{album.artist}</p>
          </div>
        ))}
      </div>

      {/* AI Modal Overlay */}
      {showAiModal && (
        <div className="absolute inset-0 z-50 flex items-center justify-center p-8 backdrop-blur-md bg-black/20">
          <div className={`w-full max-w-lg rounded-2xl shadow-2xl p-6 relative border
            ${isDark ? 'bg-gray-900/90 border-white/10 text-white' : 'bg-white/90 border-black/5 text-black'}`}
          >
            <button 
              onClick={() => setShowAiModal(false)}
              className={`absolute top-4 right-4 text-sm font-bold ${textSecondary} hover:${textPrimary}`}
            >
              CLOSE
            </button>
            
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Sparkles className="text-purple-500" />
              Gemini DJ
            </h2>
            <p className={`mb-4 ${textSecondary}`}>Describe your mood, activity, or genre, and I'll curate a list.</p>
            
            <form onSubmit={handleAiSubmit} className="mb-4">
              <div className={`flex items-center p-1 rounded-full border focus-within:ring-2 ring-purple-500/50
                 ${isDark ? 'bg-black/30 border-white/10' : 'bg-gray-100 border-black/5'}`}>
                <input 
                  type="text" 
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="e.g., 'Space synthwave for coding'..." 
                  className="flex-1 bg-transparent border-none outline-none px-4 py-2 text-sm"
                />
                <button 
                  type="submit"
                  disabled={isLoading}
                  className="bg-purple-600 text-white px-6 py-2 rounded-full font-medium hover:bg-purple-500 disabled:opacity-50 transition-colors"
                >
                  {isLoading ? '...' : 'Ask'}
                </button>
              </div>
            </form>

            {aiResponse && (
               <div className={`p-4 rounded-lg text-sm whitespace-pre-line max-h-60 overflow-y-auto custom-scrollbar
                 ${isDark ? 'bg-white/5' : 'bg-black/5'}`}>
                 {aiResponse}
               </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MainContent;