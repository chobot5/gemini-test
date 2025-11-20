import React, { useState } from 'react';
import { StarBackground } from './components/StarBackground';
import { BlackHole } from './components/BlackHole';
import { Navigation } from './components/Navigation';
import { InfoOverlay } from './components/InfoOverlay';

export type Section = 'home' | 'stars' | 'blackholes' | 'cosmos';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>('home');

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black text-white selection:bg-blue-500/30">
      {/* Background Layer 1: Distant Stars */}
      <div className="absolute inset-0 z-0">
        <StarBackground />
      </div>

      {/* Background Layer 2: The Black Hole (Centered) */}
      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
        <BlackHole />
      </div>

      {/* Foreground Layer: UI & Navigation */}
      <div className="absolute inset-0 z-20 flex flex-col justify-between pointer-events-none">
        {/* Header / Brand */}
        <header className="w-full p-6 md:p-8 flex justify-between items-center pointer-events-auto">
          <div 
            className="text-2xl md:text-3xl font-bold tracking-widest brand-font text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-300 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => setActiveSection('home')}
          >
            SINGULARITY
          </div>
          <div className="hidden md:block text-xs text-slate-500 tracking-widest uppercase">
            Interactive Simulation v2.0
          </div>
        </header>

        {/* Main Content Area (Overlay) */}
        <main className="flex-1 relative pointer-events-none flex items-center justify-center">
          {/* Allow pointer events only on the overlay content itself */}
          <InfoOverlay activeSection={activeSection} onClose={() => setActiveSection('home')} />
        </main>

        {/* Footer / Navigation */}
        <footer className="w-full pb-8 md:pb-12 flex justify-center pointer-events-auto">
          <Navigation activeSection={activeSection} onNavigate={setActiveSection} />
        </footer>
      </div>
    </div>
  );
};

export default App;