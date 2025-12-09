import React from 'react';
import { Species } from '../../types';
import ConservationBadge from './ConservationBadge';
import { X, MapPin, Skull, Droplets, Wind, Leaf } from 'lucide-react';

interface Props {
  species: Species | null;
  onClose: () => void;
}

const SpeciesModal: React.FC<Props> = ({ species, onClose }) => {
  if (!species) return null;

  const isSpirit = species.spiritForm;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Card Container - Golden Ratio approx 1:1.618 */}
      <div className="relative w-full max-w-md bg-genjiv-dark rounded-2xl overflow-hidden shadow-2xl border border-white/10 flex flex-col max-h-[90vh] animate-[slideUp_0.3s_ease-out]">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/20 backdrop-blur text-white hover:bg-white/10 transition-colors"
        >
          <X size={20} />
        </button>

        {/* Image Section (Top ~62%) */}
        <div className={`relative h-[55%] min-h-[250px] ${isSpirit ? 'bg-purple-900/20' : 'bg-gray-800'}`}>
           <div className="absolute inset-0 opacity-60 bg-[url('https://source.unsplash.com/random/800x600/?animal,wildlife')] bg-cover bg-center" />
           <div className="absolute inset-0 bg-gradient-to-t from-genjiv-dark to-transparent" />
           
           <div className="absolute bottom-4 left-6 right-6">
             <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 rounded text-[10px] bg-white/10 text-white backdrop-blur border border-white/10 uppercase tracking-wider">
                  {species.class}
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] bg-white/10 text-white backdrop-blur border border-white/10 uppercase tracking-wider">
                  {species.order}
                </span>
             </div>
             <h2 className="text-3xl font-bold text-white leading-none shadow-black drop-shadow-lg">
               {species.commonName}
             </h2>
             <p className="text-sm text-genjiv-cyan italic font-serif mt-1 opacity-90">
               {species.scientificName}
             </p>
           </div>
        </div>

        {/* Info Section (Bottom ~38%) */}
        <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
          
          {/* Stats Row */}
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
            <ConservationBadge status={species.conservationStatus} showLabel />
            <div className="flex gap-3 text-gray-400">
               {species.habitatTypes.includes('terrestrial') && <Leaf size={18} title="Terrestrial" />}
               {species.habitatTypes.includes('marine') && <Droplets size={18} title="Marine" />}
               {species.habitatTypes.includes('freshwater') && <Droplets size={18} title="Freshwater" className="text-blue-300"/>}
               {species.habitatTypes.includes('aerial') && <Wind size={18} title="Aerial" />}
               {species.dietType === 'carnivore' && <Skull size={18} title="Carnivore" />}
            </div>
          </div>

          {/* Description */}
          <div className="space-y-4">
            <p className="text-sm text-gray-300 leading-relaxed">
              {species.description}
            </p>
            
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="p-3 rounded-lg bg-white/5 border border-white/5">
                <span className="text-[10px] text-gray-500 uppercase tracking-wider block mb-1">Population</span>
                <span className="text-sm font-mono text-white">
                  {species.populationEstimate ? species.populationEstimate.toLocaleString() : 'Unknown'}
                </span>
              </div>
              <div className="p-3 rounded-lg bg-white/5 border border-white/5">
                <span className="text-[10px] text-gray-500 uppercase tracking-wider block mb-1">Native Region</span>
                <div className="flex items-center text-sm text-white truncate">
                  <MapPin size={12} className="mr-1 text-genjiv-cyan" />
                  {species.nativeRegions[0]?.name || 'Global'}
                </div>
              </div>
            </div>

            {/* Strengths */}
            <div className="pt-2">
              <span className="text-[10px] text-gray-500 uppercase tracking-wider block mb-2">Ecological Strengths</span>
              <div className="flex flex-wrap gap-2">
                {species.strengths.map((str, i) => (
                  <span key={i} className="px-2 py-1 text-xs rounded border border-genjiv-cyan/30 text-genjiv-cyan bg-genjiv-cyan/5">
                    {str}
                  </span>
                ))}
              </div>
            </div>

          </div>
          
          {/* Action Button */}
          <button className="w-full mt-8 py-3 rounded-xl bg-genjiv-cyan text-genjiv-dark font-bold hover:bg-white transition-colors shadow-[0_0_15px_rgba(0,206,209,0.3)]">
            {isSpirit ? 'REMEMBER THIS SPECIES' : 'BECOME THIS SPECIES'}
          </button>

        </div>
      </div>
    </div>
  );
};

export default SpeciesModal;
