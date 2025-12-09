import React from 'react';
import { Settings } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-40 px-6 py-4 flex justify-between items-center pointer-events-none">
      <div className="pointer-events-auto">
        <h1 className="text-2xl font-bold tracking-wider text-white">
          Gen<span className="text-genjiv-cyan">Jiv</span>
        </h1>
        <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em]">Ecological Intelligence</p>
      </div>
      
      <button 
        className="pointer-events-auto p-2 rounded-full bg-genjiv-dark/50 backdrop-blur-md border border-genjiv-cyanDim text-genjiv-cyan hover:bg-genjiv-cyan/10 transition-colors"
        aria-label="Settings"
      >
        <Settings size={20} />
      </button>
    </header>
  );
};

export default Header;
