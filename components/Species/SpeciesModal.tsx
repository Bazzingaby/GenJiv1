import React, { useState } from 'react';
import { Species, ActionType } from '../../types';
import { useApp } from '../../context/AppContext';
import { getElementTheme, getRarityStars } from '../../utils/cardStyles';
import ConservationBadge from './ConservationBadge';
import { generateSpeciesImage } from '../../services/gemini';
import { X, Sparkles, Zap, Leaf, Droplets, Skull, Shield } from 'lucide-react';

interface Props {
  species: Species | null;
  onClose: () => void;
}

const SpeciesModal: React.FC<Props> = ({ species, onClose }) => {
  const { state, dispatch } = useApp();
  const [isGenerating, setIsGenerating] = useState(false);

  if (!species) return null;

  const theme = getElementTheme(species);
  const displayImage = state.generatedImages[species.id] || species.imageUrl;

  const handleGenerateImage = async () => {
    setIsGenerating(true);
    try {
      const base64Image = await generateSpeciesImage(species);
      dispatch({
        type: ActionType.UPDATE_SPECIES_IMAGE,
        payload: { speciesId: species.id, imageUrl: base64Image }
      });
    } catch (error) {
      console.error("Failed to generate image", error);
      alert("Could not generate image. Please ensure you have an API key selected.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Card Container - Oversized Trading Card */}
      <div className={`
        relative w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] animate-[slideUp_0.3s_ease-out]
        border-[8px] ${theme.borderColor}
        bg-gradient-to-br ${theme.bgGradient}
      `}>
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-2 right-2 z-20 p-1.5 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors"
        >
          <X size={20} />
        </button>

        {/* Top Header */}
        <div className="flex justify-between items-center px-4 py-3 bg-black/20">
          <div className="flex flex-col">
             <span className="text-xs font-bold text-gray-300 uppercase tracking-widest">{species.class}</span>
             <h2 className="text-2xl font-bold text-white leading-none drop-shadow-md">
               {species.commonName}
             </h2>
          </div>
          <div className="flex flex-col items-end">
             <div className="flex items-center gap-1 text-red-400 font-bold text-lg">
               <span>HP</span>
               <span>{species.populationEstimate ? Math.min(999, Math.floor(species.populationEstimate / 1000) + 50) : '??'}</span>
             </div>
             <div className="text-xs text-gray-300">{theme.icon} {theme.type}</div>
          </div>
        </div>

        {/* Image Frame */}
        <div className="relative mx-4 mt-2 aspect-square bg-black/50 border-4 border-[#AA9977] shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] flex items-center justify-center overflow-hidden group">
           
           {displayImage ? (
             <img src={displayImage} alt={species.commonName} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
           ) : (
             <div className="flex flex-col items-center justify-center text-center p-6 text-gray-500">
               <span className="text-6xl mb-4 opacity-50">{theme.icon}</span>
               <span className="text-xs uppercase tracking-widest">No Visual Data</span>
             </div>
           )}

           {/* Generate Button Overlay */}
           {!displayImage && (
             <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px]">
                <button 
                  onClick={handleGenerateImage}
                  disabled={isGenerating}
                  className="px-6 py-3 bg-genjiv-cyan hover:bg-white text-genjiv-dark font-bold rounded-full shadow-[0_0_20px_rgba(0,206,209,0.5)] flex items-center gap-2 transition-all transform hover:scale-105"
                >
                  {isGenerating ? (
                    <>
                      <Sparkles className="animate-spin" size={18} /> Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles size={18} /> Visualize (Gemini Flash)
                    </>
                  )}
                </button>
             </div>
           )}

           {/* Regenerate Button (Small, corner) */}
           {displayImage && (
              <button 
                onClick={handleGenerateImage}
                disabled={isGenerating}
                className="absolute top-2 right-2 p-2 bg-black/50 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-genjiv-cyan hover:text-black"
                title="Regenerate Image"
              >
                <Sparkles size={16} className={isGenerating ? "animate-spin" : ""} />
              </button>
           )}

        </div>

        {/* Stats Strip */}
        <div className="mx-4 mt-1 bg-[#AA9977] h-6 flex items-center justify-center shadow-md">
           <span className="text-[10px] font-bold text-black uppercase">
              Length: {(Math.random() * 2 + 0.5).toFixed(1)}m • Weight: {(species.rarityTier * 45).toFixed(1)}kg
           </span>
        </div>

        {/* Description Body */}
        <div className="flex-1 px-5 py-4 overflow-y-auto">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs text-gray-400 italic">{species.scientificName}</span>
            <span className="text-sm tracking-widest">{getRarityStars(species.rarityTier)}</span>
          </div>

          <p className="text-sm text-gray-200 leading-relaxed font-serif border-l-2 border-white/20 pl-3 mb-6">
            {species.description}
          </p>

          {/* Abilities / Stats */}
          <div className="space-y-3">
             <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center">
                  <Zap size={18} className="text-yellow-400" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between text-xs font-bold text-white mb-1">
                     <span>STRENGTHS</span>
                     <span>ATK</span>
                  </div>
                  <div className="text-xs text-gray-300">{species.strengths.join(", ")}</div>
                </div>
             </div>

             <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center">
                  <Shield size={18} className="text-blue-400" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between text-xs font-bold text-white mb-1">
                     <span>RESISTANCES</span>
                     <span>DEF</span>
                  </div>
                  <div className="text-xs text-gray-300">
                     {species.habitatTypes.join(", ").toUpperCase()}
                  </div>
                </div>
             </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="bg-black/30 p-3 flex justify-between items-center border-t border-white/10 text-[10px] text-gray-400">
           <div className="flex items-center gap-2">
              <ConservationBadge status={species.conservationStatus} size="sm" showLabel />
           </div>
           <div>
              GenJiv Collection {new Date().getFullYear()}
           </div>
        </div>
        
      </div>
    </div>
  );
};

export default SpeciesModal;