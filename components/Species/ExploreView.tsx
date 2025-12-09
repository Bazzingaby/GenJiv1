import React, { useState, useMemo } from 'react';
import { Search, Filter, ArrowUpDown } from 'lucide-react';
import { SPECIES_DATA } from '../../data/species';
import SpeciesCard from './SpeciesCard';
import SpeciesModal from './SpeciesModal';
import { Species } from '../../types';

const ExploreView: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecies, setSelectedSpecies] = useState<Species | null>(null);
  const [filterType, setFilterType] = useState<'all' | 'spirit' | 'endangered'>('all');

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

  return (
    <div className="absolute inset-0 pt-20 pb-24 px-4 sm:px-6 lg:px-8 overflow-y-auto scrollbar-hide pointer-events-auto bg-genjiv-dark/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto h-full flex flex-col">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white tracking-tight">
              Biodiversity <span className="text-genjiv-cyan">Codex</span>
            </h2>
            <p className="text-sm text-gray-400 mt-1">
              Cataloging Earth's 8.7 million species
            </p>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap gap-3 w-full md:w-auto">
            {/* Search */}
            <div className="relative flex-grow md:flex-grow-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <input 
                type="text" 
                placeholder="Search species..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full md:w-64 pl-9 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-genjiv-cyan/50 transition-colors"
              />
            </div>
            
            {/* Filters */}
            <div className="flex bg-white/5 rounded-lg p-1 border border-white/10">
              <button 
                onClick={() => setFilterType('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${filterType === 'all' ? 'bg-white/10 text-white shadow-sm' : 'text-gray-400 hover:text-white'}`}
              >
                All
              </button>
              <button 
                onClick={() => setFilterType('endangered')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${filterType === 'endangered' ? 'bg-orange-500/20 text-orange-200 shadow-sm' : 'text-gray-400 hover:text-white'}`}
              >
                Threatened
              </button>
              <button 
                onClick={() => setFilterType('spirit')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${filterType === 'spirit' ? 'bg-purple-500/20 text-purple-200 shadow-sm' : 'text-gray-400 hover:text-white'}`}
              >
                Spirits
              </button>
            </div>
          </div>
        </div>

        {/* Grid Section */}
        {filteredSpecies.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 pb-10">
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
