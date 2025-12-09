import React from 'react';
import { Lock, Plus, Shield, Map, Users, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ActionType } from '../../types';

const TeamView: React.FC = () => {
  const { dispatch } = useApp();

  const handleNavigateToExplore = () => {
    dispatch({ type: ActionType.SET_TAB, payload: 'explore' });
  };

  const lockedSlots = [
    { id: 1, unlockSp: 100 },
    { id: 2, unlockSp: 300 },
    { id: 3, unlockSp: 500 },
    { id: 4, unlockSp: 750 },
    { id: 5, unlockSp: 1000 },
  ];

  return (
    <div className="absolute inset-0 pt-20 pb-24 px-4 sm:px-6 lg:px-8 overflow-y-auto scrollbar-hide pointer-events-auto bg-genjiv-dark/90 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto">
        
        {/* Header Section */}
        <div className="mb-8 text-center sm:text-left">
          <h2 className="text-3xl font-bold text-white tracking-tight uppercase">
            Your <span className="text-genjiv-cyan">Pack</span>
          </h2>
          <p className="text-sm text-gray-400 mt-1">
            Form bonds across species boundaries to build a resilient ecosystem
          </p>
        </div>

        {/* Stats Summary Panel */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col items-center justify-center text-center">
            <Users className="text-genjiv-cyan mb-2" size={24} />
            <span className="text-2xl font-bold text-white">0/6</span>
            <span className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">Team Size</span>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col items-center justify-center text-center">
            <Shield className="text-genjiv-cyan mb-2" size={24} />
            <span className="text-2xl font-bold text-white">--</span>
            <span className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">Total Strength</span>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col items-center justify-center text-center">
            <Map className="text-genjiv-cyan mb-2" size={24} />
            <span className="text-2xl font-bold text-white">--</span>
            <span className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">Regions</span>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Active Character Slot (Empty State) */}
          <div className="relative group aspect-[3/4] md:aspect-auto md:h-96 rounded-2xl border-2 border-dashed border-genjiv-cyan/30 bg-genjiv-cyan/5 flex flex-col items-center justify-center text-center p-6 hover:bg-genjiv-cyan/10 transition-colors">
            <div className="w-20 h-20 rounded-full bg-genjiv-cyan/20 flex items-center justify-center mb-4 text-4xl">
              🦁
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Select Your Character</h3>
            <p className="text-sm text-gray-400 mb-6">
              Choose a species from the Explore tab to begin your journey as an ecosystem ambassador.
            </p>
            <button 
              onClick={handleNavigateToExplore}
              className="px-6 py-2 bg-genjiv-cyan text-genjiv-dark font-bold rounded-lg flex items-center gap-2 hover:bg-white transition-colors"
            >
              Explore Species <ArrowRight size={16} />
            </button>
          </div>

          {/* Locked Slots */}
          {lockedSlots.map((slot) => (
            <div 
              key={slot.id}
              className="relative aspect-[3/4] md:aspect-auto md:h-96 rounded-2xl border border-white/5 bg-white/5 flex flex-col items-center justify-center text-center p-6"
            >
              <div className="absolute inset-0 bg-black/20" />
              <div className="relative z-10 flex flex-col items-center opacity-50 group-hover:opacity-100 transition-opacity">
                <div className="w-16 h-16 rounded-full bg-black/40 flex items-center justify-center mb-4 border border-white/10">
                  <Lock size={24} className="text-gray-500 animate-pulse" />
                </div>
                <h4 className="text-lg font-bold text-gray-300 uppercase tracking-wide">Locked</h4>
                <p className="text-xs text-genjiv-cyan mt-2">
                  Unlock at {slot.unlockSp} SP
                </p>
                <div className="mt-4 w-24 h-1 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-genjiv-cyan w-0" />
                </div>
              </div>
            </div>
          ))}

        </div>

        {/* Footer Info */}
        <div className="mt-8 p-4 rounded-lg bg-genjiv-cyan/5 border border-genjiv-cyan/10 text-center">
          <p className="text-sm text-genjiv-cyan">
            ✨ Tip: Earn Skill Points (SP) by discovering new species and visiting diverse biomes.
          </p>
        </div>

      </div>
    </div>
  );
};

export default TeamView;