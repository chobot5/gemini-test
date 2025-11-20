import React from 'react';
import { Section } from '../App';
import { X } from 'lucide-react';

interface InfoOverlayProps {
  activeSection: Section;
  onClose: () => void;
}

export const InfoOverlay: React.FC<InfoOverlayProps> = ({ activeSection, onClose }) => {
  if (activeSection === 'home') return null;

  const content = {
    stars: {
      title: "Stellar Nurseries",
      subtitle: "The Engines of the Universe",
      description: "Stars are massive, luminous spheres of plasma held together by their own gravity. The nearest star to Earth is the Sun. Many other stars are visible to the naked eye from Earth during the night, appearing as a multitude of fixed luminous points in the sky due to their immense distance from Earth.",
      stat: "100 Billion+",
      statLabel: "Stars in Milky Way"
    },
    blackholes: {
      title: "Event Horizon",
      subtitle: "Point of No Return",
      description: "A black hole is a region of spacetime where gravity is so strong that nothing—no particles or even electromagnetic radiation such as light—can escape from it. The theory of general relativity predicts that a sufficiently compact mass can deform spacetime to form a black hole.",
      stat: "Infinity",
      statLabel: "Singularity Density"
    },
    cosmos: {
      title: "The Deep Void",
      subtitle: "Expanding Mysteries",
      description: "The cosmos contains all of existence. From the smallest subatomic particles to the largest superclusters of galaxies, the universe is a vast, expanding web of matter and energy. Dark matter and dark energy constitute 95% of the total mass-energy content.",
      stat: "13.8 Billion",
      statLabel: "Years Old"
    }
  };

  const data = content[activeSection as keyof typeof content];
  if (!data) return null;

  return (
    <div className="absolute inset-0 flex items-center justify-center p-4 md:p-12 pointer-events-none z-30">
      <div className="relative w-full max-w-2xl pointer-events-auto animate-in fade-in zoom-in duration-500">
        
        {/* Glass Card */}
        <div className="relative overflow-hidden rounded-2xl bg-black/60 backdrop-blur-xl border border-blue-500/20 shadow-2xl shadow-blue-900/20">
          
          {/* Decorative glow */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="p-8 md:p-12 relative z-10">
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 text-white/50 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>

            <h4 className="text-cyan-400 tracking-widest uppercase text-xs font-bold mb-2 brand-font">
              {data.subtitle}
            </h4>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 brand-font">
              {data.title}
            </h2>
            
            <p className="text-slate-300 leading-relaxed text-lg mb-8 border-l-2 border-blue-500/30 pl-6">
              {data.description}
            </p>

            <div className="flex items-end gap-2">
              <span className="text-5xl font-bold text-white brand-font">{data.stat}</span>
              <span className="text-sm text-slate-400 pb-2 uppercase tracking-wider">{data.statLabel}</span>
            </div>
            
            <div className="mt-8 pt-6 border-t border-white/10 flex gap-4">
                <button className="px-6 py-2 bg-white text-black font-bold text-sm rounded hover:bg-blue-100 transition-colors">
                    Explore
                </button>
                 <button 
                 onClick={onClose}
                 className="px-6 py-2 bg-transparent border border-white/30 text-white font-bold text-sm rounded hover:bg-white/10 transition-colors">
                    Close View
                </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};