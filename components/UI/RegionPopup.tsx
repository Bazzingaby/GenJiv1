import React from 'react';
import { useApp } from '../../context/AppContext';
import { ActionType } from '../../types';
import { X, Globe, Activity, TreeDeciduous } from 'lucide-react';

const RegionPopup: React.FC = () => {
  const { state, dispatch } = useApp();
  const { selectedRegion } = state;

  if (!selectedRegion) return null;

  const handleClose = () => {
    dispatch({ type: ActionType.SET_SELECTED_REGION, payload: null });
  };

  const getDiversityColor = (index: number) => {
    if (index > 3.0) return 'text-red-400';
    if (index > 2.0) return 'text-yellow-400';
    return 'text-blue-400';
  };

  return (
    <div className="absolute top-24 right-4 z-30 w-72 animate-[slideIn_0.3s_ease-out]">
      <div className="bg-genjiv-dark/90 backdrop-blur-xl border border-genjiv-cyan/30 rounded-2xl overflow-hidden shadow-[0_0_20px_rgba(0,206,209,0.15)]">
        {/* Header */}
        <div className="relative p-4 border-b border-genjiv-cyan/20 bg-gradient-to-r from-genjiv-ocean/50 to-transparent">
          <h3 className="text-xl font-bold text-white tracking-wide pr-6">
            {selectedRegion.name}
          </h3>
          <p className="text-xs text-genjiv-cyan uppercase tracking-widest mt-1">
            {selectedRegion.metrics.biome}
          </p>
          <button 
            onClick={handleClose}
            className="absolute top-3 right-3 text-gray-400 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4">
          
          {/* Shannon Index */}
          <div className="flex items-center justify-between">
            <div className="flex items-center text-gray-300 text-sm">
              <Activity size={16} className="mr-2 text-genjiv-cyan" />
              <span>Shannon Index (H)</span>
            </div>
            <span className={`font-mono font-bold ${getDiversityColor(selectedRegion.metrics.shannonIndex)}`}>
              {selectedRegion.metrics.shannonIndex.toFixed(2)}
            </span>
          </div>

          {/* Species Count */}
          <div className="flex items-center justify-between">
            <div className="flex items-center text-gray-300 text-sm">
              <Globe size={16} className="mr-2 text-genjiv-cyan" />
              <span>Est. Species</span>
            </div>
            <span className="font-mono text-white">
              {selectedRegion.metrics.speciesCount.toLocaleString()}
            </span>
          </div>

          {/* Dominant Groups */}
          <div className="pt-2 border-t border-white/10">
            <div className="flex items-center text-gray-400 text-xs mb-2">
              <TreeDeciduous size={14} className="mr-2" />
              <span className="uppercase tracking-wider">Dominant Taxa</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {selectedRegion.metrics.dominantGroups.map((group, i) => (
                <span 
                  key={i} 
                  className="px-2 py-1 rounded-md bg-genjiv-cyan/10 text-genjiv-cyan text-xs border border-genjiv-cyan/20"
                >
                  {group}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Footer Action */}
        <button className="w-full py-3 bg-genjiv-cyan/10 hover:bg-genjiv-cyan/20 text-genjiv-cyan text-sm font-bold tracking-wide transition-colors flex items-center justify-center border-t border-genjiv-cyan/20">
          ENTER REGION
        </button>
      </div>
    </div>
  );
};

export default RegionPopup;