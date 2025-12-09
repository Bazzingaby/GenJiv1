import React from 'react';
import { Species } from '../../types';
import { useApp } from '../../context/AppContext';
import { getElementTheme, getRarityStars } from '../../utils/cardStyles';
import ConservationBadge from './ConservationBadge';

interface Props {
  species: Species;
  onClick: (species: Species) => void;
}

const SpeciesCard: React.FC<Props> = ({ species, onClick }) => {
  const { state } = useApp();
  const theme = getElementTheme(species);
  
  // Use generated image if available, otherwise undefined (placeholder logic)
  const displayImage = state.generatedImages[species.id] || species.imageUrl;

  return (
    <button
      onClick={() => onClick(species)}
      className={`
        relative group w-full aspect-[2/3] rounded-xl overflow-hidden transition-all duration-300
        hover:scale-105 hover:z-10 hover:shadow-[0_0_25px_rgba(0,0,0,0.5)]
        border-[6px] ${theme.borderColor}
        bg-gradient-to-br ${theme.bgGradient}
        text-left flex flex-col p-1.5 shadow-xl
      `}
    >
      {/* Header Bar */}
      <div className="flex justify-between items-center bg-black/20 rounded-t px-2 py-1 mb-1">
        <span className={`text-[10px] font-bold ${theme.textColor} uppercase tracking-wider`}>
          {theme.type}
        </span>
        <div className="flex items-center gap-1">
           <span className="text-[10px] text-white font-mono">
             HP <span className="text-white font-bold">{species.populationEstimate ? Math.min(999, Math.floor(species.populationEstimate / 1000) + 50) : '??'}</span>
           </span>
           <span className="text-xs">{theme.icon}</span>
        </div>
      </div>

      {/* Image Area */}
      <div className="relative w-full aspect-square bg-black/40 border-2 border-[#AA9977] shadow-inner flex items-center justify-center overflow-hidden mb-1">
        {displayImage ? (
           <img src={displayImage} alt={species.commonName} className="w-full h-full object-cover" />
        ) : (
           <div className="text-4xl opacity-50 grayscale">{theme.icon}</div>
        )}
        
        {/* Rarity Stars Overlay */}
        <div className="absolute bottom-1 right-1 text-[8px] tracking-tighter filter drop-shadow-md">
           {getRarityStars(species.rarityTier)}
        </div>
      </div>

      {/* Info Bar */}
      <div className="bg-gradient-to-r from-yellow-600 to-yellow-500 h-6 flex items-center justify-center border-t border-b border-[#AA9977] shadow-sm mb-1">
         <span className="text-[9px] font-bold text-black uppercase tracking-tight">
           {species.class} • {species.dietType} • {species.rarityTier * 20}kg
         </span>
      </div>

      {/* Abilities / Description Area */}
      <div className="flex-1 bg-white/10 rounded border border-white/5 p-2 flex flex-col justify-between">
        
        {/* Name */}
        <div className="flex justify-between items-start">
          <h3 className="text-sm font-bold text-white leading-tight drop-shadow-md">
            {species.commonName}
          </h3>
          <ConservationBadge status={species.conservationStatus} size="sm" />
        </div>

        {/* Moves / Strengths */}
        <div className="mt-2 space-y-1">
           {species.strengths.slice(0, 2).map((str, i) => (
             <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                   <div className={`w-2 h-2 rounded-full bg-${theme.type === 'FIRE' ? 'red' : 'gray'}-400`}></div>
                   <span className="text-[9px] text-gray-200 font-medium">{str}</span>
                </div>
                <span className="text-[9px] font-mono text-gray-400">{(i + 1) * 30}</span>
             </div>
           ))}
        </div>
        
        {/* Flavor Text (Truncated) */}
        <p className="text-[8px] text-gray-300 italic mt-1 leading-tight line-clamp-2 opacity-80 border-t border-white/10 pt-1">
           {species.scientificName}
        </p>
      </div>
      
      {/* Footer / Weakness */}
      <div className="mt-1 flex justify-between items-center px-1">
         <div className="flex items-center gap-1 text-[8px] text-gray-400">
            <span>weak:</span>
            <span>{species.weaknesses[0]?.substring(0,4) || 'N/A'}</span>
         </div>
         <div className="text-[8px] text-gray-500 font-mono">
            #0{Math.floor(Math.random()*90)+10}
         </div>
      </div>

    </button>
  );
};

export default SpeciesCard;
