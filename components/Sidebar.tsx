import React from 'react';
import { 
  Home, 
  Search, 
  Library, 
  Mic2, 
  Disc, 
  Music2, 
  ListMusic, 
  Radio,
  Heart
} from 'lucide-react';
import { Theme } from '../types';

interface SidebarProps {
  theme: Theme;
}

const Sidebar: React.FC<SidebarProps> = ({ theme }) => {
  const isDark = theme === 'dark';
  
  // Theme-based styles
  const textBase = isDark ? 'text-white/80' : 'text-black/80';
  const textActive = isDark ? 'text-pink-400' : 'text-blue-600';
  const textHeader = isDark ? 'text-white/50' : 'text-black/50';
  const hoverBg = isDark ? 'hover:bg-white/10' : 'hover:bg-black/5';

  const NavItem = ({ icon: Icon, label, active = false }: { icon: any, label: string, active?: boolean }) => (
    <div className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-colors ${active ? `bg-white/10 ${textActive}` : `${textBase} ${hoverBg}`}`}>
      <Icon size={20} className={active ? textActive : textBase} />
      <span className={`font-medium text-sm ${active ? textActive : textBase}`}>{label}</span>
    </div>
  );

  return (
    <div className={`w-64 flex flex-col h-full border-r ${isDark ? 'border-white/10' : 'border-black/5'} p-4`}>
      {/* Search Bar - Visual Only */}
      <div className="mb-6 relative">
        <div className={`flex items-center px-3 py-2 rounded-lg ${isDark ? 'bg-black/20 text-white' : 'bg-white/40 text-black'} border ${isDark ? 'border-white/10' : 'border-black/5'}`}>
          <Search size={16} className={isDark ? 'text-white/50' : 'text-black/50'} />
          <input 
            type="text" 
            placeholder="Search" 
            className="bg-transparent border-none outline-none ml-2 text-sm w-full placeholder-opacity-50"
            disabled
          />
        </div>
      </div>

      <div className="space-y-6 overflow-y-auto custom-scrollbar">
        <section>
          <NavItem icon={Home} label="Listen Now" active />
          <NavItem icon={Radio} label="Radio" />
          <NavItem icon={ListMusic} label="Browse" />
        </section>

        <section>
          <h3 className={`text-xs font-bold uppercase tracking-wider mb-2 px-3 ${textHeader}`}>Library</h3>
          <NavItem icon={Mic2} label="Artists" />
          <NavItem icon={Disc} label="Albums" />
          <NavItem icon={Music2} label="Songs" />
        </section>

        <section>
          <h3 className={`text-xs font-bold uppercase tracking-wider mb-2 px-3 ${textHeader}`}>Playlists</h3>
          <NavItem icon={Heart} label="Favorites" />
          <NavItem icon={ListMusic} label="Gym Mix" />
          <NavItem icon={ListMusic} label="Chill Vibes" />
        </section>
      </div>
    </div>
  );
};

export default Sidebar;