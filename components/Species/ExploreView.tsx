import React, { useState, useMemo } from 'react';
import { Search, Filter, Sparkles, Loader2, ImagePlus } from 'lucide-react';
import { SPECIES_DATA } from '../../data/species';
import SpeciesCard from './SpeciesCard';
import SpeciesModal from './SpeciesModal';
import { Species, ActionType } from '../../types';
import { useApp } from '../../context/AppContext';
import { generateSpeciesImage } from '../../services/gemini';

const ExploreView: React.FC = () => {
  const { state, dispatch } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecies, setSelectedSpecies] = useState<Species | null>(null);
  const [filterType, setFilterType] = useState<'all' | 'spirit' | 'endangered'>('all');
  
  // Batch Generation State
  const [batchProgress, setBatchProgress] = useState<{ active: boolean; current: number; total: number }>({
    active: false,
    current: 0,
    total: 0
  });

  // Filter Logic
  const filteredSpecies = useMemo(() => {
    return SPECIES_DATA.filter(s => {
      // Text Search
      const matchText = s.commonName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        s.scientificName.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Category Filter
      let matchFilter = true;
      if (filterType === 'spirit') matchFilter = s.spiritForm;
      if (filterType === 'endangered') matchFilter = ['EN', 'CR', 'VU'].includes(s.conservationStatus);

      return matchText && matchFilter;
    });
  }, [searchQuery, filterType]);

  // Batch Generation Handler
  const handleGenerateBatch = async () => {
    // Identify species missing images
    const missingImages = SPECIES_DATA.filter(s => !state.generatedImages[s.id] && !s.imageUrl);
    
    if (missingImages.length === 0) {
      alert("All species in the database already have visual data!");
      return;
    }

    if (!confirm(`Generate images for ${missingImages.length} species? This may take a few minutes.`)) {
      return;
    }

    setBatchProgress({ active: true, current: 0, total: missingImages.length });

    // Process sequentially to avoid rate limits
    for (let i = 0; i < missingImages.length; i++) {
      const species = missingImages[i];
      try {
        const base64 = await generateSpeciesImage(species);
        dispatch({
          type: ActionType.UPDATE_SPECIES_IMAGE,
          payload: { speciesId: species.id, imageUrl: base64 }
        });
      } catch (error) {
        console.error(`Failed to generate image for ${species.commonName}`, error);
        // Continue to next item even on failure
      }
      
      // Update progress
      setBatchProgress(prev => ({ ...prev, current: i + 1 }));
      
      // Small delay to be gentle on the API
      await new Promise(resolve => setTimeout(resolve, 1500));
    }

    setBatchProgress({ active: false, current: 0, total: 0 });
  };

  return (
    <div className="absolute inset-0 pt-20 pb-24 px-4 sm:px-6 lg:px-8 overflow-y-auto scrollbar-hide pointer-events-auto bg-genjiv-dark/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto h-full flex flex-col">
        
        {/* Header Section */}
        <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white tracking-tight">
              Biodiversity <span className="text-genjiv-cyan">Deck</span>
            </h2>
            <p className="text-sm text-gray-400 mt-1">
              Collect and analyze Earth's species
            </p>
          </div>

          {/* Controls */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 w-full xl:w-auto">
            
            {/* Batch Generate Button */}
            {batchProgress.active ? (
              <div className="flex items-center gap-3 px-4 py-2 bg-genjiv-cyan/10 border border-genjiv-cyan/30 rounded-lg">
                <Loader2 className="animate-spin text-genjiv-cyan" size={18} />
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-genjiv-cyan">
                    Generating... {batchProgress.current}/{batchProgress.total}
                  </span>
                  <div className="w-32 h-1 bg-gray-700 rounded-full mt-1 overflow-hidden">
                    <div 
                      className="h-full bg-genjiv-cyan transition-all duration-300"
                      style={{ width: `${(batchProgress.current / batchProgress.total) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ) : (
               <button
                onClick={handleGenerateBatch}
                className="flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-sm font-bold rounded-lg shadow-lg shadow-purple-900/20 transition-all active:scale-95"
              >
                <ImagePlus size={16} />
                Auto-Fill Images
              </button>
            )}

            {/* Search */}
            <div className="relative flex-grow sm:flex-grow-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <input 
                type="text" 
                placeholder="Search species..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-64 pl-9 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-genjiv-cyan/50 transition-colors"
              />
            </div>
            
            {/* Filters */}
            <div className="flex bg-white/5 rounded-lg p-1 border border-white/10 overflow-x-auto">
              <button 
                onClick={() => setFilterType('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap ${filterType === 'all' ? 'bg-white/10 text-white shadow-sm' : 'text-gray-400 hover:text-white'}`}
              >
                All
              </button>
              <button 
                onClick={() => setFilterType('endangered')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap ${filterType === 'endangered' ? 'bg-orange-500/20 text-orange-200 shadow-sm' : 'text-gray-400 hover:text-white'}`}
              >
                Threatened
              </button>
              <button 
                onClick={() => setFilterType('spirit')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap ${filterType === 'spirit' ? 'bg-purple-500/20 text-purple-200 shadow-sm' : 'text-gray-400 hover:text-white'}`}
              >
                Spirits
              </button>
            </div>
          </div>
        </div>

        {/* Grid Section */}
        {filteredSpecies.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 pb-10">
            {filteredSpecies.map(species => (
              <SpeciesCard 
                key={species.id} 
                species={species} 
                onClick={setSelectedSpecies} 
              />
            ))}
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-500 mt-10">
             <Filter size={48} className="mb-4 opacity-20" />
             <p>No species found matching your criteria.</p>
          </div>
        )}

      </div>

      {/* Modal */}
      <SpeciesModal 
        species={selectedSpecies} 
        onClose={() => setSelectedSpecies(null)} 
      />
    </div>
  );
};

export default ExploreView;