import React from 'react';
import { Section } from '../App';
import { Disc, Star, Globe, Sparkles } from 'lucide-react';

interface NavigationProps {
  activeSection: Section;
  onNavigate: (section: Section) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeSection, onNavigate }) => {
  const navItems: { id: Section; label: string; icon: React.ReactNode }[] = [
    { id: 'stars', label: 'Stars', icon: <Star size={18} /> },
    { id: 'blackholes', label: 'Black Holes', icon: <Disc size={18} /> },
    { id: 'cosmos', label: 'Cosmos', icon: <Sparkles size={18} /> },
  ];

  return (
    <nav className="relative">
      <div className="absolute inset-0 bg-white/5 backdrop-blur-md rounded-full border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)] transform scale-105 z-0"></div>
      <div className="relative z-10 flex items-center justify-center space-x-1 p-1 bg-transparent rounded-full">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`
              relative px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ease-out flex items-center gap-2
              ${activeSection === item.id 
                ? 'bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.4)]' 
                : 'text-slate-300 hover:text-white hover:bg-white/10'}
            `}
          >
            {item.icon}
            <span className="hidden md:inline">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};