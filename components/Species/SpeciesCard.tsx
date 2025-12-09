import React from 'react';
import { Species } from '../../types';
import ConservationBadge from './ConservationBadge';
import { getRarityLabel } from '../../utils/speciesLogic';

interface Props {
  species: Species;
  onClick: (species: Species) => void;
}

const SpeciesCard: React.FC<Props> = ({ species, onClick }) => {
  const isSpirit = species.spiritForm;
  
  return (
    <button
      onClick={() => onClick(species)}
      className={`
        group relative flex flex-col w-full aspect-[3/4] rounded-xl overflow-hidden text-left transition-all duration-300
        hover:scale-105 hover:shadow-[0_0_20px_rgba(0,206,209,0.2)]
        ${isSpirit ? 'border border-purple-500/30' : 'border border-white/5'}
      `}
    >
      {/* Background Image (Placeholder Gradient if no image) */}
      <div className={`
        absolute inset-0 bg-gradient-to-b 
        ${isSpirit ? 'from-purple-900/40 via-genjiv-dark to-purple-900/20' : 'from-gray-800 via-genjiv-dark to-gray-900'}
      `}>
        {/* Placeholder for species image */}
        <div className="w-full h-full opacity-30 bg-[url('https://source.unsplash.com/random/400x600/?animal,nature')] bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-500" />
      </div>

      {/* Rarity Stripe */}
      <div className={`
        absolute top-0 right-0 px-3 py-1 rounded-bl-xl text-[10px] font-bold tracking-widest uppercase text-white
        bg-black/50 backdrop-blur-md border-l border-b border-white/10
      `}>
        {getRarityLabel(species.rarityTier)}
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 p-4 flex flex-col justify-end bg-gradient-to-t from-genjiv-dark via-genjiv-dark/50 to-transparent">
        <div className="flex justify-between items-end mb-2">
           <ConservationBadge status={species.conservationStatus} size="sm" />
           {isSpirit && (
             <span className="text-[10px] text-purple-400 font-bold uppercase tracking-wider animate-pulse">
               Spirit Form
             </span>
           )}
        </div>
        
        <h3 className={`text-lg font-bold leading-tight ${isSpirit ? 'text-purple-100' : 'text-white'}`}>
          {species.commonName}
        </h3>
        <p className="text-xs text-gray-400 italic font-light mt-1 opacity-80">
          {species.scientificName}
        </p>
      </div>
    </button>
  );
};

export default SpeciesCard;
